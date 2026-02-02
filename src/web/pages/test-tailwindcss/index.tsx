import { NextPage } from 'next';
import React from 'react';

import { Constant } from '@/resources';
import { getInitCommonConfig } from '@/services';

/* ===== Types ===== */

interface PageConfig {
  auth: boolean;
  layout: string;
  footer: boolean;
  desktop: {
    header: {
      main: boolean;
      mobile: boolean;
      showSearch: boolean;
    };
    footer: boolean;
    onTop: boolean;
  };
  mobile: {
    header: {
      main: boolean;
      mobile: boolean;
      showSearch: boolean;
      showHamburgerMenu: boolean;
      showOtherBtn: boolean;
    };
    footer: boolean;
    onTop: boolean;
  };
  isBgr: boolean;
}

interface TestTailwindcssProps {
  menuConfig?: unknown;
  footer?: unknown;
}

/* ===== Page ===== */

const TestTailwindcss: NextPage<TestTailwindcssProps> & {
  config?: PageConfig;
  getInitialProps?: () => Promise<TestTailwindcssProps>;
} = () => {
  return (
    <h1 className="text-3xl  underline text-[red]">
      TestTailwindcss Page Router
    </h1>
  );
};

/* ===== Static config ===== */

TestTailwindcss.config = {
  auth: false,
  layout: Constant.layout.style.common,
  footer: true,
  desktop: {
    header: {
      main: true,
      mobile: false,
      showSearch: false
    },
    footer: true,
    onTop: true
  },
  mobile: {
    header: {
      main: true,
      mobile: false,
      showSearch: false,
      showHamburgerMenu: true,
      showOtherBtn: true
    },
    footer: true,
    onTop: false
  },
  isBgr: true
};

/* ===== getInitialProps ===== */

TestTailwindcss.getInitialProps = async () => {
  const commonConfig = await getInitCommonConfig();

  return {
    menuConfig: commonConfig.config,
    footer: commonConfig.footer
  };
};

export default TestTailwindcss;
