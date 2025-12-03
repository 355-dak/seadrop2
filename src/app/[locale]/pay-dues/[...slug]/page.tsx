// app/pay-dues/[...slug]/page.tsx
import PaymentMethodPage from "@/component/Payments/ViewCard";

export default function Page({ params }: { params: { slug: string[] } }) {
  // const [paymentId] = params.slug;

  return (
    <div>
      <PaymentMethodPage />
    </div>
  );
}
