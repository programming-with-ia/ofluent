export const installationPrompt = `Install OFluent components into my existing project.

Repository: <GITHUB_URL>
Existing local OFluent checkout, if available: <LOCAL_PATH_OR_LEAVE_BLANK>
Components to install: <COMPONENTS_OR_DESCRIBE_THE_UI_YOU_NEED>

1. Inspect my project first. Read its instructions and identify the app directory, framework, React version, package manager, TypeScript aliases, Tailwind version, global stylesheet, and theme setup. Preserve existing work and follow the project's conventions. If the requested components are unclear, ask which ones I need.

2. Use the local OFluent checkout if I supplied one, and verify that it contains packages/ui/src. Otherwise, clone the repository into a separate reference directory using:
   git clone --depth 1 <GITHUB_URL> <REFERENCE_DIRECTORY>
   Replace the placeholders before running the command. If the repository URL is still missing and no usable local checkout exists, ask me for one. Do not clone over my application or an existing directory. Read the source from the checkout; do not move or delete its files.

3. Copy the requested components from packages/ui/src/components into components/ofluent/, or src/components/ofluent/ if my app uses src/. Follow their imports recursively and copy the supporting components, helpers, icons, and assets they actually need. Keep supporting lib files and icon modules under the same ofluent directory, preserving the source structure where practical. Copy only the requested UI code and its dependencies. Exclude gallery demos, local reference checkouts, and node_modules. Preserve applicable license notices.

4. Rewrite @ofluent/ui/* imports to my local paths and fix relative imports after relocating files. Keep client directives where required. Inspect the copied files for framework-specific dependencies such as next/link and next/image. Adapt those to my React framework when needed, preserving their behavior. Do not add Next.js to a non-Next.js app just to satisfy an import. For Electron, integrate the UI in the React renderer and use the existing preload API for native features. For Tauri, integrate it in the React webview and use the existing Tauri commands for the Rust backend. Connect desktop window actions through the host app's APIs; keep native integrations out of ordinary website installs.

5. Check packages/ui/package.json and the actual imports. Install only the dependencies required by the copied components, using my package manager and compatible versions. Reuse existing dependencies where possible. Check internal Base UI imports for version compatibility. Do not add @ofluent/ui as a workspace or published package dependency.

6. Integrate packages/ui/src/styles/globals.css. Prefer a separate ofluent.css file imported once from my existing global stylesheet. If my project requires a single stylesheet, merge the required rules there instead. Keep CSS imports in valid order. Avoid duplicate Tailwind imports, preflight, theme declarations, and utilities. Inspect the current shadcn/tailwind.css import and preserve or replace the utilities the copied components need without replacing my existing UI components.

7. Reconcile conflicting CSS variables, base styles, dark-mode selectors, and theme mappings with my existing design. Preserve unrelated app styles. Make the OFluent controls use the intended Fluent tokens, scoping conflicting rules where needed. Include their required animations and utilities. Update @source paths for the destination so Tailwind detects the copied components. The source uses Tailwind v4 syntax; if my setup is incompatible, explain the required changes before attempting a broad migration.

8. Inspect CSS url() references and component asset paths. Copy required fonts and other assets from the gallery's public directory into my app's asset location, preserve applicable notices, and update URLs. Connect the controls to my existing light/dark theme setup instead of adding a duplicate theme provider. Retain the components' keyboard behavior, focus styles, disabled states, and accessibility semantics.

9. Add a small example using the installed components and local imports, following my app's routing conventions. Run the relevant available type, lint, and build checks. Fix issues introduced by this installation. Report any checks you could not run, files copied or changed, dependencies added, and any remaining compatibility issues.`;
