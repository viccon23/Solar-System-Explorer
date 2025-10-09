/// <reference types="@react-three/fiber" />

import { extend } from '@react-three/fiber';
import * as THREE from 'three';

// Extend React Three Fiber with Three.js types
extend(THREE);

declare global {
  namespace JSX {
    interface IntrinsicElements {
      group: any;
      mesh: any;
      sphereGeometry: any;
      meshStandardMaterial: any;
      meshBasicMaterial: any;
      pointLight: any;
      ambientLight: any;
      lineBasicMaterial: any;
      bufferGeometry: any;
      bufferAttribute: any;
    }
  }
}
