export const forms = {
  validation: {
    required: 'This field is required',
    email: 'Please enter a valid email',
    phone: 'Please enter a valid phone number',
    password: 'Password must be at least 6 characters',
    confirmPassword: 'Passwords do not match',
    minLength: 'Must be at least {min} characters',
    maxLength: 'Must be at most {max} characters',
  },
  errors: {
    generic: 'Something went wrong. Please try again.',
    network: 'Network error. Please check your connection.',
    unauthorized: 'Please sign in to continue',
    forbidden: 'You do not have permission',
    notFound: 'Resource not found',
  },
  actions: {
    save: 'Save',
    cancel: 'Cancel',
    delete: 'Delete',
    edit: 'Edit',
    submit: 'Submit',
    loading: 'Processing...',
  },
} as const;
