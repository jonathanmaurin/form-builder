export interface FormField {
  id: string;
  type: FormFieldType;
  question: string;
  required: boolean;
  options?: string[];
  placeholder?: string;
  description?: string;
}

export type FormFieldType =
  | 'text'
  | 'email'
  | 'number'
  | 'textarea'
  | 'select'
  | 'radio'
  | 'checkbox'
  | 'date'
  | 'phone';

export interface Form {
  id: string;
  title: string;
  description?: string;
  fields: FormField[];
  createdAt: Date;
  updatedAt: Date;
}

export interface FormResponse {
  id: string;
  formId: string;
  responses: Record<string, any>;
  submittedAt: Date;
}

export interface FormBuilderState {
  currentForm: Form | null;
  forms: Form[];
  responses: FormResponse[];
}