import Link from "next/link";
import styles from "./Footer.module.css";
import Github from "./icons/Github";
import Telegram from "./icons/Telegram";

const Footer = () => (
  <footer className={styles.footer}>
    <Link
      href="https://github.com/alexlwn123/lastpaywins"
      target="_blank"
      rel="noreferrer"
    >
      <Github /> Source
    </Link>
    <Link
      href="https://t.me/+ebguDutaWqE1ZmE5"
      target="_blank"
      rel="noreferrer"
    >
      <Telegram /> Telegram
    </Link>
    <Link
      href="https://twitter.com/_alexlewin"
      target="_blank"
      rel="noreferrer"
    >
      @_alexlewin
    </Link>
    <Link href="https://twitter.com/chdwlch" target="_blank" rel="noreferrer">
      @chdwlch
    </Link>
  </footer>
);
export default Footer;
