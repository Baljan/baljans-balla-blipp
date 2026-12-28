import type { NextPage } from "next";
import dynamic from "next/dynamic";
import Head from "next/head";

// Client-only: everything on it depends on who is logged in.
const BlippAdmin = dynamic(() => import("../blippen/admin/BlippAdmin"), {
  ssr: false,
});

const Admin: NextPage = () => (
  <>
    <Head>
      <title>Admin — Baljans Balla Blipp</title>
      <meta name="viewport" content="width=device-width, initial-scale=1" />
    </Head>
    <BlippAdmin />
  </>
);

export default Admin;
