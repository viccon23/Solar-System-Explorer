/**
 * Type declarations for CSS Modules
 * Allows TypeScript to recognize .module.css imports
 */

declare module '*.module.css' {
  const classes: { [key: string]: string };
  export default classes;
}
