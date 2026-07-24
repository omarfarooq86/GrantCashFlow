import { Body, Button, Container, Head, Heading, Html, Preview, Section, Text } from "@react-email/components";

export function Day3Email({ name = "there" }: { name?: string }) {
  return (
    <Html>
      <Head />
      <Preview>3 tips to write better grant proposals with AI</Preview>
      <Body style={main}>
        <Container style={container}>
          <Heading style={h1}>3 Tips for Better AI Proposals</Heading>
          <Section>
            <Text style={text}>Hi {name},</Text>
            <Text style={text}>You&apos;ve been using GrantCashFlow for a few days. Here are three tips to get the best results from our AI:</Text>
            <Text style={heading}><strong>1. Upload your documents first</strong></Text>
            <Text style={text}>Upload your 501(c)(3) letter, past proposals, and budget. The AI reads these and writes proposals that match your organization&apos;s actual voice and data.</Text>
            <Text style={heading}><strong>2. Be specific in the questionnaire</strong></Text>
            <Text style={text}>Instead of &quot;youth program,&quot; write &quot;after-school literacy program serving 150 at-risk youth ages 12-16 in South Chicago.&quot; More detail = better proposals.</Text>
            <Text style={heading}><strong>3. Use the scoring feature</strong></Text>
            <Text style={text}>After generating a draft, click &quot;Score My Proposal&quot; to get AI feedback on clarity, completeness, and competitiveness. It&apos;s like having a grant reviewer on your team.</Text>
            <Button href="{{dashboardUrl}}/dashboard/documents" style={button}>
              Upload Your Documents →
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
const heading = { color: "#2d2926", fontSize: "16px", fontWeight: "bold", margin: "16px 0 4px" };
const text = { color: "#4a4540", fontSize: "15px", lineHeight: "24px", margin: "8px 0" };
const button = { backgroundColor: "#0d4f4f", borderRadius: "8px", color: "#fff", fontSize: "15px", fontWeight: "bold", padding: "12px 24px", textDecoration: "none", display: "inline-block", margin: "16px 0" };
