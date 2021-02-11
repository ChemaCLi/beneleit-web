export interface CompositeFiledProps {
  children?: any;
  onChange?: (args: any) => any;
  onClickAdd?: (addNewCallback: any) => any;
  addLabel?: string;
  value?: any;
  maxItems?: number;
  isAddDisabled?: boolean;
  addButton?: React.ReactElement;
}
