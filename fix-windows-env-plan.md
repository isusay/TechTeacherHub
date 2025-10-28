# Fix for Windows Environment Variable Issue

## Problem Analysis
The current `package.json` contains Unix-style environment variable syntax that doesn't work on Windows:
- Line 7: `"dev": "NODE_ENV=development tsx server/index.ts"`
- Line 9: `"start": "NODE_ENV=production node dist/index.js"`

Windows doesn't recognize the `NODE_ENV=value` syntax, resulting in the error:
```
'NODE_ENV' is not recognized as an internal or external command,
operable program or batch file.
```

## Solution Approach
We'll use the `cross-env` package to make environment variable setting work across platforms.

## Implementation Steps

### 1. Add cross-env as a dev dependency
Add `"cross-env": "^7.0.3",` to the devDependencies section in package.json

### 2. Update the scripts in package.json
Change:
- `"dev": "NODE_ENV=development tsx server/index.ts"` 
  to: `"dev": "cross-env NODE_ENV=development tsx server/index.ts"`
  
- `"start": "NODE_ENV=production node dist/index.js"`
  to: `"start": "cross-env NODE_ENV=production node dist/index.js"`

### 3. Install the new dependency
Run `npm install` to install cross-env

### 4. Test the solution
Run `npm run dev` to verify it works on Windows

## Alternative Solutions Considered
1. **Windows-specific syntax**: Using `set NODE_ENV=development && tsx server/index.ts` - not cross-platform
2. **Separate scripts for different platforms**: More complex to maintain
3. **Using .env files**: Would require additional configuration

The cross-env approach was selected as it's the most common, well-maintained, and provides a clean cross-platform solution.

## Implementation Details

### Changes Made

1. **Added cross-env as a dev dependency** in package.json:
   ```json
   "devDependencies": {
     "cross-env": "^7.0.3",
     // ... other dependencies
   }
   ```

2. **Updated the scripts in package.json** to use cross-env syntax:
   ```json
   "scripts": {
     "dev": "cross-env NODE_ENV=development tsx server/index.ts",
     "start": "cross-env NODE_ENV=production node dist/index.js",
     // ... other scripts
   }
   ```

3. **Fixed server configuration** in server/index.ts to handle the reusePort option on Windows:
   ```typescript
   server.listen({
     port,
     host: "0.0.0.0",
     // reusePort is not supported on Windows, so we'll only enable it on non-Windows platforms
     ...(process.platform !== 'win32' && { reusePort: true }),
   }, () => {
     log(`serving on port ${port}`);
   });
   ```

### Testing

The solution was tested by running `npm run dev` on Windows, which now executes successfully without the previous error about NODE_ENV not being recognized.

### Result

The project can now be run on Windows using `npm run dev` without any environment variable-related errors.