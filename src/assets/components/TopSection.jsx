import styled from "styled-components";
import RectangleImage from "../image/RectangleImage.png";

const SectionContainer = styled.div`
    width: 100%;
    background-color: #F9F9F9;
    display: flex;
    align-items: stretch;
    box-sizing: border-box;
    border-bottom: 1px solid #1A1A1A;
    overflow: hidden;
    min-height: 250px;
`;

const ContentArea = styled.div`
    flex: 1;
    padding: 40px 57px 45px 85px;
    display: flex;
    flex-direction: column;
`;

const TitleBox = styled.div`
    display: inline-flex;
    align-items: center;
    justify-content: center;
    padding: 8px 18px;
    border: 2px solid #1A1A1A;
    color: #1A1A1A;
    font-size: 36px;
    font-family: Pretendard;
    font-weight: 700;
    line-height: normal;
    align-self: flex-start;
    position: relative;
`;

const Corner = styled.span`
    position: absolute;
    width: 6px;
    height: 6px;
    background-color: #1A1A1A;

    &.tl { top: -3px; left: -3px; }
    &.tr { top: -3px; right: -3px; }
    &.bl { bottom: -3px; left: -3px; }
    &.br { bottom: -3px; right: -3px; }
`;

const Subtitle = styled.p`
    color: #1A1A1A;
    font-size: 18px;
    font-family: Pretendard;
    font-weight: 500;
    margin: 17px 0 0 0;
    line-height: normal;
    text-align: left; 
`;

const ButtonRow = styled.div`
    display: flex;
    gap: 18px;
    margin-top: 40px;
`;

const ClassButton = styled.button`
    width: 92px;
    height: 44px;
    background: ${props => props.$active ? '#C5D600' : 'white'};
    border: 1px solid #1A1A1A;
    display: inline-flex;
    justify-content: center;
    align-items: center;
    color: #1A1A1A;
    font-size: 18px;
    font-family: Pretendard;
    font-weight: 500;
    cursor: pointer;
    box-sizing: border-box;
`;

const DecorativeArea = styled.div`
    display: flex;
    align-items: stretch;
    flex-shrink: 0;
`;

const DecorImage = styled.img`
    height: 100%;
    width: auto;
    display: block;
    object-fit: cover;
`;

const GENERATIONS = ["14기", "13기", "12기", "11기"];

export default function TopSection({ activeGen, onGenChange }) {
    return (
        <SectionContainer>
            <ContentArea>
                <TitleBox>
                    <Corner className="tl" />
                    <Corner className="tr" />
                    <Corner className="bl" />
                    <Corner className="br" />
                    구성원
                </TitleBox>
                <Subtitle>서경대학교 멋쟁이사자처럼의 구성원들을 살펴보세요.</Subtitle>
                <ButtonRow>
                    {GENERATIONS.map(gen => (
                        <ClassButton
                            key={gen}
                            $active={activeGen === gen}
                            onClick={() => onGenChange(gen)}
                        >
                            {gen}
                        </ClassButton>
                    ))}
                </ButtonRow>
            </ContentArea>

            <DecorativeArea>
                <DecorImage src={RectangleImage} alt="" />
            </DecorativeArea>
        </SectionContainer>
    );
}
