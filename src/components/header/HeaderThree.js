import React from "react";
import logo from "../../assets/logo/Asset 3.png";
import Navbar from "./elements/navbar/Navbar";
import HeaderContainer from "container/header/HeaderContainerOne";
import HeaderConfig from "components/header/elements/config/HeaderConfigOne";

const HeaderThree = () => {
  return (
    <HeaderContainer logoVersion="light" transparent sticky>
      <div className="header-left flex-20" style={{ marginTop: "10px", marginBottom: "10px" }}>
        <img
          src={logo}
          alt="Nilaas Logo"
          width={80}
          style={{
            objectFit: "contain",
            display: "block",
          }}
        />
      </div>

      <div className="header-flex-right flex-80">
        <Navbar />
        <HeaderConfig />
      </div>
    </HeaderContainer>
  );
};

export default HeaderThree;
