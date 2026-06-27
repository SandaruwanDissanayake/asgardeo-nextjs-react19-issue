# Asgardeo Auth Next.js 16 + React 19 Compatibility Issue Tracker

This repository provides a minimal reproducible example (MRE) showcasing the breaking integration issues between the `@asgardeo/nextjs` (v1.x) Auth SDK and modern web stacks running **Next.js 16 (with Turbopack)** and **React 19**.

The goal of this repository is to track, document, and provide an architectural blueprint to resolve these compatibility gaps within the core Asgardeo JavaScript Monorepo.

---

## 🚨 The Core Problems

When upgrading a Next.js application integrated with Asgardeo to Next.js 16 and React 19, the application fails during local development and build states due to two distinct architectural changes in upstream frameworks:

### 1. Infinite Session Verification Loop (React 19 Concurrent Rendering)
The application completely freezes on the `Verifying secure session...` loader screen on client-side hydration. 
* **Cause:** The SDK triggers an inline state dispatch or route context synchronization directly inside the execution block of the rendering phase (specifically around components inheriting from context or `<User />` hooks).
* **React 19 Behavior:** In React 19's strict concurrent rendering, dispatching a state change while another component is rendering is strictly forbidden and results in a broken UI cycle or infinite loops.

#### Console Error Log:
```text
Cannot update a component (`Router`) while rendering a different component (`BaseUser`).
To locate the bad setState() call inside `BaseUser`, follow the stack trace as described in...
    at BaseUser (index.js:145)
    at renderRootConcurrent (react-dom.development.js:24510)
```
### 2.Native Proxy Router Conflict (middleware.ts vs proxy.ts in Next.js 16)
When spinning up the development server using Turbopack (next dev --turbo), routing completely breaks or halts with unhandled exceptions.
* **Cause: Next.js 16 natively deprecates the traditional standalone global middleware.ts interceptor hook for internal request redirection, establishing the new decoupled proxy.ts architecture for edge/node request management.

* **Result: The SDK's underlying routing configuration fails to comply with the named exports expected by the modern Turbopack proxy router.

---

## 🛠️ Proposed Architectural Fixes (The Solution)
To achieve native compatibility with React 19 and Next.js 16+, the core SDK code inside the asgardeo/javascript monorepo (packages/nextjs) requires the following modifications:

### Fix 01: Wrap State Dispatches in Side-Effects (useEffect)
All active context mutations inside client-facing components (such as packages/nextjs/src/client/components/*) must be wrapped within standard hooks to prevent rendering side-effects.

#### ❌ Before (Breaking in React 19):

``` // Executing inside the component's direct rendering flow
if (status === "authenticated" && !user.isAuthenticated) {
    setIsAuthenticated(true);
} 
```

#### After (React 19 Compliant):

```// Properly deferred to the layout/commit phase via side-effects
useEffect(() => {
    if (status === "authenticated" && !user.isAuthenticated) {
        setIsAuthenticated(true);
    }
}, [status, user.isAuthenticated]);
```
### Fix 02: Support the proxy.ts Entry-Point Export Configuration

The bundler config (esbuild.config.mjs) and the source entry directories within the SDK must explicitly package and export a proxy configuration block alongside middleware to gracefully allow Next.js 16 engines to capture routing contexts.

---

# 🚀 How to Reproduce

### 1.Clone this repository:
```
git clone [https://github.com/](https://github.com/)<your-username>/asgardeo-nextjs-react19-issue.git
cd asgardeo-nextjs-react19-issue
```

### 2.Install dependencies:

```
npm install
# or
pnpm install
```

### 3.Run the development server with Turbopack enabled:
```
npm run dev
```

### 4.Observe the console layout warning and the infinite Verifying secure session... hydration screen on the initial browser handshake.