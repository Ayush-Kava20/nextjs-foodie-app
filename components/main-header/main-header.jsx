import React from 'react';
import classes from './main-header.module.css';
import Link from 'next/link';
import Image from 'next/image';
import logoImg from '@/assets/logo.png';
import HeaderStyle from './main-header-style';
import NavLink from '../ui/NavLink';

function MainHeader() {
  return (
    <>
      <HeaderStyle />
      <header className={classes.header}>
        <Link href="/" className={classes.logo}>
          <Image src={logoImg} alt="Food on dish" />
          Nextlevel Food
        </Link>

        <nav className={classes.nav}>
          <ul>
            <li>
              <NavLink href="/meals">Browse Meals</NavLink>
            </li>
            <li>
              <NavLink href="/community">Foodie Community</NavLink>
            </li>
          </ul>
        </nav>
      </header>
    </>
  );
}

export default MainHeader;
