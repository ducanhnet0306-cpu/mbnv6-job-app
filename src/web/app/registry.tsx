'use client';

import { useState, type PropsWithChildren, type ComponentType } from 'react';
import { useServerInsertedHTML } from 'next/navigation';
import { ServerStyleSheet, StyleSheetManager } from 'styled-components';
import isPropValid from '@emotion/is-prop-valid';

type ShouldForwardProp = (
  prop: string,
  elementToBeRendered: string | ComponentType<any>
) => boolean;

export default function StyledComponentsRegistry({
  children
}: PropsWithChildren) {
  // Only create stylesheet once with lazy initial state
  const [styledComponentsStyleSheet] = useState(() => new ServerStyleSheet());

  useServerInsertedHTML(() => {
    const styles = styledComponentsStyleSheet.getStyleElement();
    styledComponentsStyleSheet.instance.clearTag();
    return <>{styles}</>;
  });

  // Fix error: name props camelCase
  const shouldForwardProp: ShouldForwardProp = (prop, elementToBeRendered) => {
    // Allow styled-components internals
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
