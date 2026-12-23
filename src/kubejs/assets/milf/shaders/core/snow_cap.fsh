#version 150
#moj_import <embersquesting:eq_gui.glsl>

uniform float U_Depth = 4.0;
uniform float U_Band = 9.0;
uniform float U_Right = 0.0;

void main() {
    vec2 p = floor(eqPixel());
    float x = p.x;
    float hill = eqNoise(vec2(x * 0.09, 3.0)) * 0.7 + eqNoise(vec2(x * 0.31, 9.0)) * 0.3;
    float edge = min(x, eqSize().x - U_Right - 1.0 - x);
    float depth = floor(1.5 + U_Depth * hill * smoothstep(-1.0, 7.0, edge));
    float y = U_Band - 1.0 - p.y;
    float drip = step(0.8, eqHash(vec2(floor(x / 3.0), 6.0))) * step(3.0, edge);
    if (edge < 0.0 || y >= depth + 2.0 || y < 2.0 - drip) {
        discard;
    }
    float under = step(y, 2.0 - drip);
    vec3 col = mix(vec3(0.93, 0.95, 1.0), vec3(0.66, 0.72, 0.90), under);
    col = mix(col, vec3(0.80, 0.85, 0.97), (1.0 - under) * step(0.72, eqHash(p + 4.0)));
    fragColor = eqOut(vec4(col, 1.0));
}
