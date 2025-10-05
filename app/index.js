import { useState } from 'react';
import Layout from './layout';
import Onboarding from '../components/onboarding';
import { Timer } from '../components/timer';
import { AppList } from '../components/apps-list';

export default function App() {
  const [showOnboarding, setShowOnboarding] = useState(false);

  return (
    <Layout>
      {showOnboarding ? (
        <Onboarding onFinish={() => { setShowOnboarding(false); fetchData(); }} />
      ) : (
        <>
          <Timer />
          <AppList />
        </>
      )}
    </Layout>
  );
}
