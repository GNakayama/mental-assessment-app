export type RootStackParamList = {
  Welcome: undefined;
  Question: undefined;
  Results: undefined;
};

declare global {
  namespace ReactNavigation {
    interface RootParamList extends RootStackParamList {}
  }
}
