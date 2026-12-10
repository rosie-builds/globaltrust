import PageHero from "../../components/PageHero";
import OpenAccountForm from "../../components/OpenAccountForm";
import { IconCheck } from "../../components/Icons";

export const metadata = { title: "Open an Account | GlobalTrust Bank" };

export default function OpenAccountPage() {
  return (
    <>
      <PageHero
        crumb="Open an Account"
        title="Open an account in three steps"
        text="Pick a product, tell us who you are, check the details. About five minutes, no branch visit."
      />
      <section className="section">
        <div className="container">
          <div className="open-grid">
            <OpenAccountForm />
            <aside>
              <div className="card">
                <h3>What you will need</h3>
                <ul className="tick-list" style={{ marginTop: 12 }}>
                  <li><IconCheck size={15} /> A photo ID</li>
                  <li><IconCheck size={15} /> Proof of address</li>
                  <li><IconCheck size={15} /> A phone number we can reach you on</li>
                </ul>
              </div>
              <div className="notice notice--info" style={{ marginTop: 16 }}>
                This is a demo build. The form validates and issues a reference number locally, but nothing is sent or
                stored, and no account is opened.
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
