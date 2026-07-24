import { Body, Button, Container, Head, Heading, Html, Preview, Section, Text, Row, Column } from "@react-email/components";

export function Day14Email({ name = "there" }: { name?: string }) {
  return (
    <Html>
      <Head />
      <Preview>Your trial is ending — here&apos;s what you&apos;ve accomplished</Preview>
      <Body style={main}>
        <Container style={container}>
          <Heading style={h1}>Your Trial Is Ending Soon ⏰</Heading>
          <Section>
            <Text style={text}>Hi {name},</Text>
            <Text style={text}>
              Your 14-day free trial ends in 2 days. We hope GrantCashFlow has helped you find and write better grants. Here&apos;s what you get when you upgrade:
            </Text>
            <Row style={{ margin: "16px 0", backgroundColor: "#f0f8f4", padding: "16px", borderRadius: "8px" }}>
              <Column>
                <Text style={{ margin: "4px 0", fontSize: "14px" }}>✅ Unlimited AI proposal drafts</Text>
                <Text style={{ margin: "4px 0", fontSize: "14px" }}>✅ Advanced grant matching</Text>
                <Text style={{ margin: "4px 0", fontSize: "14px" }}>✅ SMS deadline alerts</Text>
                <Text style={{ margin: "4px 0", fontSize: "14px" }}>✅ Unlimited document storage</Text>
                <Text style={{ margin: "4px 0", fontSize: "14px" }}>✅ Team collaboration</Text>
                <Text style={{ margin: "4px 0", fontSize: "14px" }}>✅ Priority support</Text>
              </Column>
            </Row>
            <Text style={text}>From <strong>$29/month</strong> — less than the cost of one hour of a professional grant writer.</Text>
            <Button href="{{dashboardUrl}}/dashboard/settings" style={button}>
              Upgrade Now →
            </Button>
            <Text style={{ ...text, color: "#999", fontSize: "13px" }}>
              Your proposals and documents are safe. If you don&apos;t upgrade, your account will be limited to 2 active grants. You can upgrade anytime.
            </Text>
          </Section>
        </Container>
      </Body>
    </Html>
  );
}

const main = { backgroundColor: "#faf8f4", fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif', padding: "20px" };
const container = { backgroundColor: "#ffffff", margin: "0 auto", padding: "40px 30px", maxWidth: "560px", borderRadius: "12px", border: "1px solid #f0e8d5" };
const h1 = { color: "#0d4f4f", fontSize: "22px", fontWeight: "bold", margin: "0 0 16px" };
const text = { color: "#4a4540", fontSize: "15px", lineHeight: "24px", margin: "8px 0" };
const button = { backgroundColor: "#d4922a", borderRadius: "8px", color: "#fff", fontSize: "15px", fontWeight: "bold", padding: "12px 24px", textDecoration: "none", display: "inline-block", margin: "16px 0" };
