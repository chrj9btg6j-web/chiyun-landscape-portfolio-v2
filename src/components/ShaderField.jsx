import { Component } from 'react';
import { ShaderGradient, ShaderGradientCanvas } from '@shadergradient/react';
import { getSceneTone } from '../visual/visualTokens';

class ShaderBoundary extends Component {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    return this.state.hasError ? null : this.props.children;
  }
}

export function ShaderField({ slug, enabled }) {
  if (!enabled) return null;
  const tone = getSceneTone(slug);

  return (
    <div className="shader-field" aria-hidden="true">
      <ShaderBoundary>
        <ShaderGradientCanvas
          className="shader-field__canvas"
          pixelDensity={1.25}
          fov={42}
          lazyLoad
          powerPreference="high-performance"
        >
          <ShaderGradient
            type="plane"
            animate="on"
            color1={tone.color1}
            color2={tone.color2}
            color3={tone.color3}
            shader="defaults"
            uSpeed={0.16}
            uStrength={0.65}
            uDensity={1.1}
            uFrequency={2.2}
            uAmplitude={1.1}
            cAzimuthAngle={180}
            cPolarAngle={95}
            cDistance={3.3}
            cameraZoom={1.6}
            brightness={0.92}
            grain="on"
            grainBlending={0.16}
            reflection={0.08}
            enableTransition
          />
        </ShaderGradientCanvas>
      </ShaderBoundary>
    </div>
  );
}

export default ShaderField;
