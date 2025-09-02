import Link from "next/link";

export default function Home() {
  return (
    <div>
      <h1>Hello World</h1>
      <hr />
      <Link href={"/users-client"}>Users at client</Link>
      <br />
      <Link href={"/users-server"}>Users at server</Link>
    </div>
  );
}
