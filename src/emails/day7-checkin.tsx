import { Body, Button, Container, Head, Heading, Html, Preview, Section, Text } from "@react-email/components";

export function Day7Email({ name = "there" }: { name?: string }) {
  return (
    <Html>
      <Head />
      <Preview>You&apos;re halfway through your trial — here&apos;s how it&apos;s going</Preview>
      <Body style={main}>
        <Container style={container}>
          <Heading style={h1}>Halfway Through Your Trial 🎯</Heading>
          <Section>
            <Text style={text}>Hi {name},</Text>
            <Text style={text}>You&apos;re 7 days into your GrantCashFlow trial. Here&apos;s a quick check-in:</Text>
            <Text style={text}><strong>Still exploring?</strong> Try our <a href="{{baseUrl}}/demo">live demo</a> to see the full proposal generation flow. Or watch a 2-minute walkthrough.</Text>
            <Text style={text}><strong>Already created proposals?</strong> Great! Make sure to score them with our AI review tool — it gives you actionable feedback on clarity and competitiveness.</Text>
            <Text style={text}><strong>Have questions?</strong> Reply to this email. We respond within a few hours on weekdays.</Text>
            <Button href="{{dashboardUrl}}/dashboard/proposals/new" style={button}>
              Create a New Proposal →
            </Button>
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
const button = { backgroundColor: "#0d4f4f", borderRadius: "8px", color: "#fff", fontSize: "15px", fontWeight: "bold", padding: "12px 24px", textDecoration: "none", display: "inline-block", margin: "16px 0" };
