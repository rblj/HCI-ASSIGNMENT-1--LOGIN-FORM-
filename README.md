# Authentication Dialog 

A simple but modern, responsive login and registration dialog with dark/light mode toggle, form validation, and social login options.

<img width="454" height="319" alt="image" src="https://github.com/user-attachments/assets/f1f892a3-f413-44d4-8b0f-8297f82d6cbb" />
<img width="364" height="318" alt="image" src="https://github.com/user-attachments/assets/6cc50507-8b5c-499a-9cd8-a5339fb59f12" />



## Features

- **Tab-based Authentication**:
  - Smooth transitioning between login and registration forms
  - Context-aware headers for each state
- **Enhanced Validation**:
  - Email format validation (`user@example.com`)
  - Password strength requirements
  - Real-time error feedback
- **Dark/Light Mode**:
  - System preference detection
  - Persistent theme selection
- **Accessibility**:
  - Semantic HTML
  - ARIA labels
  - Keyboard navigable
- **Responsive Design**:
  - Mobile-friendly layout
  - Adaptive sizing

## Technical Highlights

```mermaid
graph TD
    A[HTML5] --> B[CSS3]
    A --> C[JavaScript]
    B --> D[CSS Variables]
    C --> E[Form Validation]
    C --> F[Theme Management]
    C --> G[Tab Switching]
