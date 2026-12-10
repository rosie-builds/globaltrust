import PageHero from "../../components/PageHero";
import LoginForm from "../../components/LoginForm";

export const metadata = { title: "Sign in | GlobalTrust Bank" };

export default function LoginPage() {
  return (
    <>
      <PageHero
        crumb="Sign in"
        title="Welcome back"
        text="Sign in to see balances, move money and manage your cards."
      />
      <section className="section">
        <div className="container">
          <div style={{ maxWidth: 520 }}>
            <LoginForm />
          </div>
        </div>
      </section>
    </>
  );
}
