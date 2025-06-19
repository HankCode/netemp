import Container from "@/components/Container";
import TextRevealByWord from "@/components/ui/text-reveal";

const HomeTextReveal = () => {
  const paragraph =
    "We are a team of web developers & designers, SEO experts, and digital marketers dedicated to helping you grow your business online. We understand that the digital landscape is constantly evolving, and we stay ahead of the curve with the latest tools, techniques, and trends to ensure our clients achieve sustainable growth.";

  return (
    <Container section>
      <TextRevealByWord paragraph={paragraph} />
    </Container>
  );
};

export default HomeTextReveal;
