//! Pure-Rust/WASM viewport-aware controller for landing page UI preview videos.
//! Videos stay paused until visible, pause offscreen, and fall back to static
//! `.webp` screenshots under `prefers-reduced-motion: reduce` or playback errors.

#[cfg(target_arch = "wasm32")]
pub(super) use browser::{observe_video, VideoHandle};

pub(super) fn prefers_reduced_motion() -> bool {
    #[cfg(target_arch = "wasm32")]
    {
        web_sys::window()
            .and_then(|window| window.match_media("(prefers-reduced-motion: reduce)").ok())
            .flatten()
            .is_some_and(|query| query.matches())
    }
    #[cfg(not(target_arch = "wasm32"))]
    {
        false
    }
}

#[cfg(target_arch = "wasm32")]
mod browser {
    use std::cell::RefCell;
    use std::rc::{Rc, Weak};
    use wasm_bindgen::{prelude::*, JsCast};
    use web_sys::{
        HtmlVideoElement, IntersectionObserver, IntersectionObserverEntry,
        IntersectionObserverInit, MediaQueryList,
    };

    pub struct VideoHandle {
        state: Rc<RefCell<VideoState>>,
    }

    impl VideoHandle {
        pub fn set_paused(&self, paused: bool) {
            let mut state = self.state.borrow_mut();
            state.user_paused = paused;
            state.sync_playback();
        }
    }

    impl Drop for VideoHandle {
        fn drop(&mut self) {
            self.state.borrow_mut().dispose();
        }
    }

    struct VideoState {
        video: HtmlVideoElement,
        visible: bool,
        user_paused: bool,
        reduced_motion: bool,
        observer: Option<IntersectionObserver>,
        _observer_cb: Option<Closure<dyn FnMut(js_sys::Array)>>,
        motion_query: Option<MediaQueryList>,
        motion_cb: Option<Closure<dyn FnMut()>>,
    }

    impl VideoState {
        fn sync_playback(&self) {
            if self.visible && !self.user_paused && !self.reduced_motion {
                self.video.set_muted(true);
                if let Ok(promise) = self.video.play() {
                    // Swallow AbortError/NotAllowedError when pause() or autoplay policy interrupts play().
                    wasm_bindgen_futures::spawn_local(async move {
                        let _ = wasm_bindgen_futures::JsFuture::from(promise).await;
                    });
                }
            } else {
                let _ = self.video.pause();
            }
        }

        fn dispose(&mut self) {
            let _ = self.video.pause();
            if let (Some(query), Some(cb)) = (self.motion_query.take(), self.motion_cb.take()) {
                let _ = query
                    .remove_event_listener_with_callback("change", cb.as_ref().unchecked_ref());
            }
            if let Some(observer) = self.observer.take() {
                observer.disconnect();
            }
            self._observer_cb = None;
        }
    }

    pub fn observe_video(id: &str, user_paused: bool) -> Option<VideoHandle> {
        let window = web_sys::window()?;
        let document = window.document()?;
        let video = document
            .get_element_by_id(id)?
            .dyn_into::<HtmlVideoElement>()
            .ok()?;

        video.set_muted(true);
        video.set_loop(true);

        let reduced_query = window
            .match_media("(prefers-reduced-motion: reduce)")
            .ok()
            .flatten();
        let reduced_motion = reduced_query.as_ref().is_some_and(MediaQueryList::matches);

        let state = Rc::new(RefCell::new(VideoState {
            video: video.clone(),
            visible: false,
            user_paused,
            reduced_motion,
            observer: None,
            _observer_cb: None,
            motion_query: None,
            motion_cb: None,
        }));

        let weak: Weak<RefCell<VideoState>> = Rc::downgrade(&state);
        let observer_cb =
            Closure::<dyn FnMut(js_sys::Array)>::new(move |entries: js_sys::Array| {
                let Some(state) = weak.upgrade() else {
                    return;
                };
                let mut state = state.borrow_mut();
                for item in entries.iter() {
                    let Ok(entry) = item.dyn_into::<IntersectionObserverEntry>() else {
                        continue;
                    };
                    state.visible = entry.is_intersecting();
                }
                state.sync_playback();
            });

        let init = IntersectionObserverInit::new();
        init.set_root_margin("100px 0px");
        init.set_threshold(&JsValue::from_f64(0.05));

        let observer =
            IntersectionObserver::new_with_options(observer_cb.as_ref().unchecked_ref(), &init)
                .ok()?;
        observer.observe(&video);

        {
            let mut borrowed = state.borrow_mut();
            borrowed.observer = Some(observer);
            borrowed._observer_cb = Some(observer_cb);
        }

        if let Some(query) = reduced_query {
            let observed = query.clone();
            let weak = Rc::downgrade(&state);
            let motion_cb = Closure::<dyn FnMut()>::new(move || {
                let Some(state) = weak.upgrade() else {
                    return;
                };
                let mut state = state.borrow_mut();
                state.reduced_motion = observed.matches();
                state.sync_playback();
            });
            if query
                .add_event_listener_with_callback("change", motion_cb.as_ref().unchecked_ref())
                .is_ok()
            {
                let mut borrowed = state.borrow_mut();
                borrowed.motion_query = Some(query);
                borrowed.motion_cb = Some(motion_cb);
            }
        }

        Some(VideoHandle { state })
    }
}
