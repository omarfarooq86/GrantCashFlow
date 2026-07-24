import { Body, Button, Container, Head, Heading, Html, Preview, Section, Text, Row, Column } from "@react-email/components";

interface WelcomeEmailProps {
  name?: string;
}

export function WelcomeEmail({ name = "there" }: WelcomeEmailProps) {
  return (
    <Html>
      <Head />
      <Preview>Welcome to GrantCashFlow — start winning more grants with AI</Preview>
      <Body style={main}>
        <Container style={container}>
          <Heading style={h1}>Welcome to GrantCashFlow! 🎉</Heading>
          <Section>
            <Text style={text}>Hi {name},</Text>
            <Text style={text}>
              Thank you for starting your <strong>14-day free trial</strong>. You now have full access to:
            </Text>
            <Row style={{ margin: "16px 0" }}>
              <Column>🔍 AI Grant Discovery</Column>
              <Column>✍️ AI Proposal Writer</Column>
            </Row>
            <Row style={{ margin: "8px 0" }}>
              <Column>📅 Deadline Calendar</Column>
              <Column>📄 Document Vault</Column>
            </Row>
            <Row style={{ margin: "8px 0" }}>
              <Column>👥 Team Collaboration</Column>
              <Column>📊 Proposal Scoring</Column>
            </Row>
            <Text style={text}>
              <strong>Next step:</strong> Complete your organization profile so our AI can personalize proposals for your nonprofit.
            </Text>
            <Button href="{{dashboardUrl}}/onboarding" style={button}>
              Complete Setup (5 min)
            </Button>
            <Text style={text}>
              Need help? Reply to this email — we&apos;re real people here to help.
            </Text>
          </Section>
        </Container>
      </Body>
    </Html>
  );
}

const main = { backgroundColor: "#faf8f4", fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif', padding: "20px" };
const container = { backgroundColor: "#ffffff", margin: "0 auto", padding: "40px 30px", maxWidth: "560px", borderRadius: "12px", border: "1px solid #f0e8d5" };
const h1 = { color: "#0d4f4f", fontSize: "24px", fontWeight: "bold", margin: "0 0 20px" };
const text = { color: "#4a4540", fontSize: "15px", lineHeight: "24px", margin: "12px 0" };
const button = { backgroundColor: "#0d4f4f", borderRadius: "8px", color: "#fff", fontSize: "15px", fontWeight: "bold", padding: "12px 24px", textDecoration: "none", display: "inline-block", margin: "16px 0" };
