import { EffectComposer, Bloom, Vignette, ChromaticAberration, DepthOfField } from '@react-three/postprocessing';
import { BlendFunction } from 'postprocessing';
import { Vector2 } from 'three';

interface SpaceEffectsProps {
    enableBloom?: boolean;
    enableVignette?: boolean;
    enableChromaticAberration?: boolean;
    enableDepthOfField?: boolean;
    bloomIntensity?: number;
    focusDistance?: number;
}

export default function SpaceEffects({
    enableBloom = true,
    enableVignette = true,
    enableChromaticAberration = true,
    enableDepthOfField = false, // Can be heavy on performance
    bloomIntensity = 1.5,
    focusDistance = 0.02
}: SpaceEffectsProps) {
    return (
        <EffectComposer>
            {/* Bloom for sun glow and star brightness */}
            {enableBloom && (
                <Bloom
                    intensity={bloomIntensity}
                    luminanceThreshold={0.2}
                    luminanceSmoothing={0.9}
                    mipmapBlur={true}
                    radius={0.8}
                />
            )}

            {/* Vignette for cinematic edge darkening */}
            {enableVignette && (
                <Vignette
                    offset={0.3}
                    darkness={0.7}
                    eskil={false}
                    blendFunction={BlendFunction.NORMAL}
                />
            )}

            {/* Chromatic aberration for lens realism */}
            {enableChromaticAberration && (
                <ChromaticAberration
                    blendFunction={BlendFunction.NORMAL}
                    offset={new Vector2(0.0006, 0.0006)}
                    radialModulation={true}
                    modulationOffset={0.5}
                />
            )}

            {/* Depth of field - optional for performance */}
            {enableDepthOfField && (
                <DepthOfField
                    focusDistance={focusDistance}
                    focalLength={0.05}
                    bokehScale={4}
                />
            )}
        </EffectComposer>
    );
}
