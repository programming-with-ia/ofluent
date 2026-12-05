export type ApiProp<Name extends string = string> = {
  name: Name;
  type: string;
  defaultValue?: string;
  description: string;
  required?: boolean;
};

export type ApiComponent = {
  componentName: string;
  props: readonly ApiProp[];
  /** Overrides the root URL. Null suppresses inherited links for custom parts. */
  baseUiUrl?: string | null;
  description?: string;
};

export type ApiReference = {
  components: readonly ApiComponent[];
  /** Omit for custom controls that do not forward Base UI props. */
  baseUiUrl?: string;
};

/** Check curated prop names against the public component without importing it at runtime. */
export function defineApiComponent<Props>(
  component: Omit<ApiComponent, "props"> & {
    props: readonly ApiProp<Extract<keyof Props, string>>[];
  },
): ApiComponent {
  return component;
}
