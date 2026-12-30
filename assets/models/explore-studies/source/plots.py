"""Proposed plots in the tour's X/Z plane. Positive Z runs south."""

from dataclasses import dataclass
from math import cos, radians, sin


@dataclass(frozen=True)
class Plot:
    center: tuple
    yaw: float
    width: float
    depth: float
    join: tuple
    bend: tuple
    offset: float = 0
    # Distance from the plot's front edge to the path endpoint and control.
    landing: float = 1.32
    approach: float = 4
    apron: float = 1.53

    def point(self, right, forward):
        """Map a local offset to the ground plane. Forward points out of the door."""
        x, z = self.center
        a = radians(self.yaw)
        return (
            x + right * cos(a) + forward * sin(a),
            z - right * sin(a) + forward * cos(a),
        )

    def walk(self, count=32):
        # The final control keeps the last section normal to the doorway.
        end = self.point(self.offset, self.depth / 2 + self.landing)
        control = self.point(self.offset, self.depth / 2 + self.approach)
        for i in range(count + 1):
            t = i / count
            u = 1 - t
            yield tuple(
                u**3 * a + 3 * u * u * t * b + 3 * u * t * t * c + t**3 * d
                for a, b, c, d in zip(self.join, self.bend, control, end)
            )


PLOTS = {
    "basic": Plot(
        (-26.5, 69), 164, 11.9, 10.46, (-30, 45), (-25.81, 47.2),
        offset=-0.16, landing=-0.22, approach=7.57,
    ),
    "gino": Plot((16, -84.3), -90, 8.8, 7, (3.03, -76.56), (4.1, -84.9), -0.58),
    "onyo": Plot((43, -4), 104, 6.6, 6.4, (56.96, -6.94), (53, -6.5)),
    "nino": Plot((41, 56.55), -160, 8.6, 7.8, (36.57, 38.92), (36.25, 47.2)),
    "pizza": Plot(
        (76.5, -51.5), 12, 7.60, 7.68, (83.2, -39.95), (81.9, -42.4),
        offset=1.16, landing=2.09, approach=4.77, apron=2.30,
    ),
    "chicken": Plot(
        (80.5, -23.0), 150, 7.60, 7.68, (81.6, -38.1), (83.5, -34.8),
        offset=0.0, landing=2.09, approach=3.80, apron=2.30,
    ),
    "coffee": Plot(
        (-57.5, 69.5), -155, 7.60, 8.25, (-50.8, 42.3), (-66.5, 49.0),
        offset=-1.10, landing=1.53, approach=8.50, apron=1.55,
    ),
}
