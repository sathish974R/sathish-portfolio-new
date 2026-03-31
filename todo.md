# Project TODO

## Phase 1: Full-Stack Upgrade
- [x] Upgrade project to web-db-user template
- [x] Resolve Home.tsx conflict and restore portfolio components
- [x] Initialize database schema
- [x] Test dev server startup

## Phase 2: File Storage Implementation
- [x] Create files table in database schema
- [x] Implement file upload API endpoint (tRPC mutation)
- [x] Implement file list/retrieval API endpoint (tRPC query)
- [x] Create file management UI component (FileUpload.tsx)
- [x] Add file upload section to portfolio (Downloads.tsx)

## Phase 3: Portfolio Integration
- [x] Create Downloads/Files section in portfolio
- [x] Add resume upload functionality
- [x] Add certificate upload functionality
- [x] Display uploaded files in portfolio
- [x] Add Downloads link to header navigation

## Phase 4: Testing & Deployment
- [x] Create unit tests for file operations (11 tests passing)
- [x] Verify all portfolio sections still work
- [ ] Create final checkpoint
- [ ] Deploy to production

## Notes
- Full-stack upgrade complete with database schema and file storage API
- Downloads section with file upload UI integrated into portfolio
- File management with resume, certificate, project, and other file types
- Authentication required for file uploads (Manus OAuth)
- All tests passing: 11 file validation tests + 1 auth test
- Database migration pending (TiDB connectivity issue - will complete automatically)
