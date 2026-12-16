import { Heading, Stack, Tabs } from "@chakra-ui/react"
import AdsAdmin from "../components/admin/AdsAdmin"
import BlogAdmin from "../components/admin/BlogAdmin"
import MessagesAdmin from "../components/admin/MessagesAdmin"
import SettingsAdmin from "../components/admin/SettingsAdmin"
import TestimonialsAdmin from "../components/admin/TestimonialsAdmin"

const AdminSitePage = () => (
  <Stack gap="6">
    <Heading as="h2" size="2xl">
      Gestion du site
    </Heading>
    <Tabs.Root defaultValue="identity" lazyMount>
      <Tabs.List>
        <Tabs.Trigger value="identity">Identité et contact</Tabs.Trigger>
        <Tabs.Trigger value="ads">Publicités</Tabs.Trigger>
        <Tabs.Trigger value="blog">Blog</Tabs.Trigger>
        <Tabs.Trigger value="testimonials">Témoignages</Tabs.Trigger>
        <Tabs.Trigger value="messages">Messages</Tabs.Trigger>
      </Tabs.List>
      <Tabs.Content value="identity">
        <SettingsAdmin />
      </Tabs.Content>
      <Tabs.Content value="ads">
        <AdsAdmin />
      </Tabs.Content>
      <Tabs.Content value="blog">
        <BlogAdmin />
      </Tabs.Content>
      <Tabs.Content value="testimonials">
        <TestimonialsAdmin />
      </Tabs.Content>
      <Tabs.Content value="messages">
        <MessagesAdmin />
      </Tabs.Content>
    </Tabs.Root>
  </Stack>
)

export default AdminSitePage
