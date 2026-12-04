
export interface PageAction {
    label:string, 
    icon?:string,
    run: () => void
}

export interface PageHeader {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  action?: PageAction;
}