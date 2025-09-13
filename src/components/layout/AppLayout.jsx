import {Flex, Layout} from 'antd';
import AppHeader from "@/components/layout/AppHeader";
import AppSider from "@/components/layout/AppSider";
import AppContent from "@/components/layout/AppContent/AppContent";

export default function AppLayout() {
  return (
    <Flex
      gap="middle"
      wrap
    >
      <Layout>
        <AppHeader />
        <Layout>
          <AppSider />
          <AppContent />
        </Layout>
      </Layout>
    </Flex>
  )
}

