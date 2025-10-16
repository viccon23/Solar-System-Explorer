/**
 * ControlsHelp - Shows keyboard/mouse control instructions
 */

import React, { useState } from 'react';
import styles from './ControlsHelp.module.css';

export const ControlsHelp: React.FC = () => {
  const [visible, setVisible] = useState(true);
  
  if (!visible) {
    return (
      <button 
        className={styles.showButton}
        onClick={() => setVisible(true)}
        aria-label="Show controls help"
      >
        ?
      </button>
    );
  }
  
  return (
    <div className={styles.helpPanel}>
      <div className={styles.header}>
        <h3>Controls</h3>
        <button 
          className={styles.closeButton}
          onClick={() => setVisible(false)}
          aria-label="Hide controls help"
        >
          ×
        </button>
      </div>
      <div className={styles.controls}>
        <div className={styles.section}>
          <strong>Movement:</strong>
          <ul>
            <li><kbd>W</kbd> <kbd>A</kbd> <kbd>S</kbd> <kbd>D</kbd> - Fly around</li>
            <li><kbd>Space</kbd> - Move up</li>
            <li><kbd>Ctrl</kbd> - Move down</li>
            <li><kbd>Shift</kbd> - Sprint (3x speed boost)</li>
          </ul>
        </div>
        <div className={styles.section}>
          <strong>Camera:</strong>
          <ul>
            <li>Click and drag mouse to look around</li>
          </ul>
        </div>
        <div className={styles.section}>
          <strong>Interaction:</strong>
          <ul>
            <li>Hover over planets to see names</li>
            <li>Click planets to select them</li>
          </ul>
        </div>
      </div>
    </div>
  );
};
