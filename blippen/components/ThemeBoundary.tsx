import { Component, ReactNode } from "react";
import { defaultTheme } from "../themes";
import { Theme } from "../utils/types";

type Props = {
  theme: Theme;
  children: (theme: Theme) => ReactNode;
};

type State = { theme: Theme | null; crashed: boolean };

// Shows the default theme if the wanted one crashes, since a blipp with the
// wrong colors is better than none. Another theme gets a new chance.
export default class ThemeBoundary extends Component<Props, State> {
  state: State = { theme: null, crashed: false };

  static getDerivedStateFromError(): Partial<State> {
    return { crashed: true };
  }

  static getDerivedStateFromProps({ theme }: Props, state: State) {
    return theme === state.theme ? null : { theme, crashed: false };
  }

  render() {
    const { theme, children } = this.props;
    return children(this.state.crashed ? defaultTheme : theme);
  }
}
