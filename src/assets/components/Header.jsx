import styled from "styled-components";
import { Link } from "react-router-dom";
import skulogo from "../image/skulogo.png";

const HeaderContainer = styled.div`
    width: 100%;
    height: 76px;
    display: flex;
    align-items: center;
    background-color: white;
    box-sizing: border-box;
    border-top: 1px solid #1A1A1A;
    border-bottom: 1px solid #1A1A1A;
`;

const LeftSection = styled.div`
    display: flex;
    height: 76px;
    padding: 0 40px;
    align-items: center;
    gap: 16px;
    flex-shrink: 0;
    border-right: 1px solid #1A1A1A;
    box-sizing: border-box;
`;

const SkuLogo = styled.img`
    width: 46px;
    height: 46px;
`;

const SiteName = styled.span`
    color: #1A1A1A;
    font-size: 22px;
    font-family: Pretendard;
    font-weight: 700;
    white-space: nowrap;
`;

const Spacer = styled.div`
    flex: 1;
`;

const NavSection = styled.div`
    display: flex;
    height: 76px;
    padding: 0 48px;
    align-items: center;
    gap: 48px;
    flex-shrink: 0;
    box-sizing: border-box;
    border-left: 1px solid #1A1A1A;
`;

const LoginSection = styled.div`
    display: flex;
    height: 76px;
    padding: 0 40px;
    align-items: center;
    flex-shrink: 0;
    border-left: 1px solid #1A1A1A;
    box-sizing: border-box;
`;

const NavItem = styled.div`
    color: #1A1A1A;
    text-align: center;
    font-family: Pretendard;
    font-size: 18px;
    font-weight: 600;
    line-height: normal;
    letter-spacing: -0.88px;
    cursor: pointer;
    white-space: nowrap;
    text-decoration: none;
`;

export default function Header() {
    return (
        <HeaderContainer>
            <LeftSection>
                <SkuLogo src={skulogo} />
                <SiteName>멋쟁이사자처럼 서경대학교</SiteName>
            </LeftSection>

            <Spacer />

            <NavSection>
                <NavItem as={Link} to="/recruit">지원하기</NavItem>
                <NavItem as={Link} to="/project">프로젝트</NavItem>
                <NavItem as={Link} to="/members">구성원</NavItem>
            </NavSection>

            <LoginSection>
                <NavItem as={Link} to="/login">로그인/회원가입</NavItem>
            </LoginSection>
        </HeaderContainer>
    );
}