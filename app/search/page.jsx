import PageHero from "../../components/PageHero";
import SearchResults from "../../components/SearchResults";

export const metadata = { title: "Search | GlobalTrust Bank" };

export default function SearchPage() {
  return (
    <>
      <PageHero crumb="Search" title="Search GlobalTrust" text="Accounts, loans, branches and pages across the site." />
      <section className="section">
        <div className="container">
          <SearchResults />
        </div>
      </section>
    </>
  );
}
