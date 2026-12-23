#version 150
#moj_import <embersquesting:eq_gui.glsl>

uniform float U_Spacing = 11.0;
uniform float U_Swag = 4.0;
uniform float U_Sag = 3.5;
uniform float U_LineState = 0.0;
uniform float U_LineLit = 0.0;

vec3 bulbColor(float id) {
    float k = mod(id, 4.0);
    if (k < 0.5) {
        return vec3(1.0, 0.77, 0.38);
    }
    if (k < 1.5) {
        return vec3(1.0, 0.44, 0.48);
    }
    if (k < 2.5) {
        return vec3(0.48, 0.93, 0.61);
    }
    return vec3(0.49, 0.73, 1.0);
}

float sag(float g, float swags, float count) {
    float u = fract(g * swags / count) * 2.0 - 1.0;
    return U_Sag * (1.0 - u * u);
}

float box(vec2 q, vec2 center, vec2 halfSize, float aa) {
    vec2 d = abs(q - center) - halfSize;
    return 1.0 - smoothstep(-aa, aa, max(d.x, d.y));
}

void main() {
    vec2 size = max(eqSize(), vec2(1.0));
    float unit = size.y / 16.0;
    vec2 p = eqPixel() / unit;
    float len = size.x / unit;
    float mid = 8.0;

    vec2 across = dFdx(p);
    vec2 below = -dFdy(p);
    float scale = max(length(below), 0.0001);
    vec2 right = across / max(length(across), 0.0001);
    vec2 down = below / scale;
    float crisp = 1.0 - smoothstep(0.6, 0.95, scale);
    float aa = clamp(scale * 0.6, 0.02, 0.6);

    float count = max(floor(len / U_Spacing + 0.5), 1.0);
    float swags = max(floor(count / U_Swag + 0.5), 1.0);
    float gap = len / count;
    float g = p.x / gap;

    float done = 1.0 - step(0.5, abs(U_LineState - 1.0));
    float luma = dot(vertexColor.rgb, vec3(0.299, 0.587, 0.114));
    float open = smoothstep(0.6, 0.85, luma) * (1.0 - done);
    float t = eqSeconds();
    float upright = 1.0 - smoothstep(0.1, 0.3, abs(down.y));
    float solid = mix(0.55, 1.0, max(done, open));

    float wireY = mid - 2.0 * down.y + down.y * sag(clamp(g, 0.0, count - 0.001), swags, count);
    float wire = 1.0 - smoothstep(0.5 - aa * 0.5, 0.5 + max(aa, 0.25), abs(p.y - wireY));
    vec3 col = vertexColor.rgb * mix(0.85, 0.62, done);
    float a = wire * 0.9;
    vec3 haloCol = vec3(0.0);
    float halo = 0.0;

    for (int i = -1; i <= 1; i++) {
        float id = floor(g) + float(i);
        if (id < 0.0 || id > count - 0.5) {
            continue;
        }
        float hang = sag(id + 0.5, swags, count) - 2.0;
        vec2 d = p - vec2((id + 0.5) * gap, mid) - down * hang;
        d -= right * upright * (mod(id, 2.0) * 2.0 - 1.0) * 2.0;
        vec2 q = vec2(dot(d, right), dot(d, down)) + 0.5;
        q = mix(q, floor(q) + 0.5, crisp);

        float k = 0.66 + 0.34 * sin(t * (1.5 + 0.7 * eqHash(vec2(id, 2.7))) + 6.283 * eqHash(vec2(id, 5.1)));
        vec3 lamp = bulbColor(id);
        vec3 off = mix(vec3(0.25, 0.23, 0.35), lamp, 0.2);
        vec3 warm = mix(off, vec3(1.0, 0.88, 0.66), 0.5);
        vec3 body = mix(mix(off, warm, open), lamp * (0.42 + 0.58 * k), done);
        vec3 shine = mix(body, vec3(1.0), 0.12 + 0.5 * k * done);

        float cap = box(q, vec2(0.5, 0.5), vec2(0.5, 0.5), aa);
        float bulb = max(box(q, vec2(0.5, 2.0), vec2(1.5, 1.0), aa), box(q, vec2(0.5, 3.5), vec2(0.5, 0.5), aa));
        float spot = box(q, vec2(0.5, 1.5), vec2(0.5, 0.5), aa);

        float glow = max(0.0, 1.0 - length(q - vec2(0.5, 2.5)) / 4.6);
        glow *= (done * 0.42 * k + open * 0.08) * (1.0 + 0.4 * U_LineLit);
        if (glow > halo) {
            halo = glow;
            haloCol = lamp;
        }
        col = mix(col, vec3(0.38, 0.35, 0.50), cap);
        col = mix(col, body, bulb);
        col = mix(col, shine, spot);
        a = max(a, max(cap, bulb) * solid);
    }

    halo *= 1.0 - smoothstep(6.4, 8.0, abs(p.y - mid));
    float outA = clamp(a + halo * (1.0 - a), 0.0, 1.0);
    col = mix(haloCol, col, a / max(outA, 0.001));
    fragColor = vec4(col, outA * vertexColor.a) * ColorModulator;
}
