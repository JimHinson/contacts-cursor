# Contact Management Application
## 2025-09-09   
This application was created by Cursor. Cursor created all files and set up the application, with two errors.  
The following prompt was used:  
    create a new contact management application which should:  
    * store the contact information  
    * include a 'next contact date' field  
    * store how i met the contact  
    * store the contents of our last meeting/discussion  

1. It didn't create tsconfig.json, so index.tsx could not resolve ./App.  When prompted, Cursor created the missing file, which seems to work (I say 'seems to' because I'm not testing the app yet.)
1. Second error:  
`File 'c:/src/contacts.cursor/client/node_modules/@types/react-dom/client.d.ts' is not a module.` 
Cursor was able to fix this problem as well:
`Fix: Changed from ReactDOM.createRoot() to importing createRoot directly from 'react-dom/client'. This resolves the TypeScript module resolution error by using the correct import pattern for React 18's client API.`
I then prompted Cursor to prepare files to be committed:  
initialize git and stage files to be committed.
