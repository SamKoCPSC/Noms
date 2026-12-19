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
        end = self.point(self.offset, self.depth / 2 + 1.32)
        control = self.point(self.offset, self.depth / 2 + 4)
        for i in range(count + 1):
            t = i / count
            u = 1 - t
            yield tuple(
                u**3 * a + 3 * u * u * t * b + 3 * u * t * t * c + t**3 * d
                for a, b, c, d in zip(self.join, self.bend, control, end)
            )


PLOTS = {
    "gino": Plot((16, -84.3), -90, 8.8, 7, (3.03, -76.56), (4.1, -84.9), -0.58),
    "onyo": Plot((43, -4), 104, 6.6, 6.4, (56.96, -6.94), (53, -6.5)),
    "nino": Plot((41, 56.55), -160, 8.6, 7.8, (36.57, 38.92), (36.25, 47.2)),
}
