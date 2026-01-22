'use client';

import { useState, type ReactNode } from 'react';
import { useServerInsertedHTML } from 'next/navigation';
import {
  ServerStyleSheet,
  StyleSheetManager,
  type ShouldForwardProp
} from 'styled-components';
import isPropValid from '@emotion/is-prop-valid';

interface StyledComponentsRegistryProps {
  children: ReactNode;
}

export default function StyledComponentsRegistry({
  children
}: StyledComponentsRegistryProps) {
  // Only create stylesheet once with lazy initial state
  const [styledComponentsStyleSheet] = useState<ServerStyleSheet>(
    () => new ServerStyleSheet()
  );

  useServerInsertedHTML(() => {
    const styles = styledComponentsStyleSheet.getStyleElement();
    styledComponentsStyleSheet.instance.clearTag();
    return <>{styles}</>;
  });

  // Fix error: invalid DOM props (camelCase, custom props)
  const shouldForwardProp: ShouldForwardProp = (
    prop: string,
    elementToBeRendered: string | React.ComponentType<any>
  ) => {
    // Allow styled-components internals & React components
    if (typeof elementToBeRendered !== 'string') {
      return true;
    }
    return isPropValid(prop);
  };

  if (typeof window !== 'undefined') {
    return (
      <StyleSheetManager shouldForwardProp={shouldForwardProp}>
        {children}
      </StyleSheetManager>
    );
  }

  return (
    <StyleSheetManager
      sheet={styledComponentsStyleSheet.instance}
      shouldForwardProp={shouldForwardProp}
    >
      {children}
    </StyleSheetManager>
  );
}
