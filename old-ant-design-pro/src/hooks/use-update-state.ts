export function useUpdateState(
  setState: React.Dispatch<React.SetStateAction<any>>
) {
  return {
    updateState: (values: any) => {
      setState((prevState: any) => ({
        ...prevState,
        ...values
      }));
    }
  }
}
