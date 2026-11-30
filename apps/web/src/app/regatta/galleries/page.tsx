import { sanityClient } from "@sudburyrc/api";
import groq from "groq";
import { Container } from "@/components/layouts/container";
import { Copy } from "@/components/stour/copy";
import { PageHeader } from "@/components/stour/hero/page-header";
import { Link } from "@/components/stour/link";
import { DateFormatter } from "@/components/utils/date-formatter";
import { createMetadata } from "@/lib/create-metadata";

export const metadata = createMetadata({
  description: "Professional photography from the Sudbury Regatta.",
  image: { title: "Official Photography" },
  title: "Official Photography | Sudbury Regatta",
});

export interface Gallery {
  _key: string;
  name: string;
  password?: string;
  url: string;
}

export interface Regatta {
  _id: string;
  date: string;
  galleries: Gallery[];
}

const Photography = async () => {
  const regattas: Regatta[] = await sanityClient.fetch(
    groq`
      *[_type == "regattas" && galleries != null] | order(date desc) {
          _id,
          date, 
          galleries
      }`,
  );

  return (
    <>
      <PageHeader breadcrumbs title="Official regatta photography" />
      <Container>
        <div className="prose prose-lg max-w-none pb-16">
          <table>
            <thead>
              <tr>
                <th scope="col">Year</th>
                <th scope="col">
                  <span className="sr-only sm:not-sr-only">Password</span>
                </th>
                <th scope="col">Providers</th>
              </tr>
            </thead>
            <tbody>
              {regattas.map(({ _id, date, galleries }) => (
                <tr key={_id}>
                  <th scope="row">
                    <DateFormatter dateString={date} format="year" />
                    <span className="hidden sm:inline"> Regatta</span>
                  </th>

                  <td className="align-middle!">
                    {galleries.map(({ _key, password }) => {
                      if (!password) return null;

                      return (
                        <span id={_key} key={_key}>
                          <span className="hidden select-none sm:inline">
                            Password:{" "}
                          </span>
                          <Copy value={password} />
                        </span>
                      );
                    })}
                  </td>

                  <td>
                    <div className="flex flex-wrap gap-x-6 gap-y-1">
                      {galleries.map(({ url, name, _key }) => {
                        if (!url) return null;

                        return (
                          <Link external href={url} key={_key}>
                            {name}
                          </Link>
                        );
                      })}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Container>
    </>
  );
};

export default Photography;
