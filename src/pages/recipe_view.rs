use dioxus::prelude::*;
use uuid::Uuid;

#[component]
pub(super) fn RecipeViewTracker(recipe: Uuid, anonymous: bool) -> Element {
    #[cfg(target_arch = "wasm32")]
    {
        use wasm_bindgen::prelude::*;
        #[wasm_bindgen(module = "/assets/recipe-view.js")]
        extern "C" {
            #[wasm_bindgen(catch, js_name = qualifyRecipeView)]
            async fn qualify(
                signal: web_sys::AbortSignal,
                anonymous: bool,
            ) -> Result<JsValue, JsValue>;
        }
        let controller = use_hook(|| web_sys::AbortController::new().ok());
        let cleanup = controller.clone();
        use_drop(move || {
            if let Some(controller) = cleanup {
                controller.abort();
            }
        });
        use_future(move || {
            let signal = controller.as_ref().map(|controller| controller.signal());
            async move {
                if let Some(signal) = signal {
                    if qualify(signal, anonymous)
                        .await
                        .ok()
                        .and_then(|value| value.as_bool())
                        == Some(true)
                    {
                        let _ = crate::api::recipe_views::record_recipe_view(recipe).await;
                    }
                }
            }
        });
    }
    rsx! {}
}
