import { useState } from "react";
import styled from "styled-components";
import TopSection from "../components/TopSection";
import InfoBox from "../components/InfoBox";
import { members } from "./memberData";

const PageContent = styled.div`
    padding: 48px 85px;
    box-sizing: border-box;
`;

const SectionBlock = styled.div`
    margin-bottom: 56px;
`;

const SectionTitle = styled.h2`
    font-size: 24px;
    font-family: Pretendard;
    font-weight: 700;
    color: #1A1A1A;
    margin: 0 0 24px 0;
    text-align: left;  
`;

const TrackBlock = styled.div`
    margin-bottom: 40px;
`;

const TrackTitle = styled.h3`
    font-size: 18px;
    font-family: Pretendard;
    font-weight: 600;
    color: #1A1A1A;
    margin: 0 0 16px 0;
    text-align: left;  
`;

const CardGrid = styled.div`
    display: flex;
    flex-wrap: wrap;
    gap: 16px;
`;

/* 운영진용 - 카드 위에 트랙명(대표/부대표)을 붙이기 위한 컬럼 레이아웃 */
const TrackColumn = styled.div`
    display: flex;
    flex-direction: column;
    gap: 8px;
`;

const SECTIONS_14 = ["운영진", "PO", "FRONTEND", "BACKEND", "아기사자"];
const SUBTRACKS_AGISAJA = ["PO", "FRONTEND", "BACKEND"];

function Gen14Layout({ data }) {
    return (
        <>
            {SECTIONS_14.map(section => {
                const sectionData = data.filter(m => m.section === section);
                if (sectionData.length === 0) return null;

                if (section === "운영진") {
                    return (
                        <SectionBlock key={section}>
                            <SectionTitle>{section}</SectionTitle>
                            <CardGrid>
                                {sectionData.map(m => (
                                    <TrackColumn key={m.id}>
                                        <TrackTitle>{m.track}</TrackTitle>
                                        <InfoBox name={m.name} department={m.department} photo={m.photo} />
                                    </TrackColumn>
                                ))}
                            </CardGrid>
                        </SectionBlock>
                    );
                }

                if (section === "아기사자") {
                    return (
                        <SectionBlock key={section}>
                            <SectionTitle>{section}</SectionTitle>
                            {SUBTRACKS_AGISAJA.map(track => {
                                const trackData = sectionData.filter(m => m.track === track);
                                if (trackData.length === 0) return null;
                                return (
                                    <TrackBlock key={track}>
                                        <TrackTitle>{track}</TrackTitle>
                                        <CardGrid>
                                            {trackData.map(m => (
                                                <InfoBox key={m.id} name={m.name} department={m.department} photo={m.photo} />
                                            ))}
                                        </CardGrid>
                                    </TrackBlock>
                                );
                            })}
                        </SectionBlock>
                    );
                }

                return (
                    <SectionBlock key={section}>
                        <SectionTitle>{section}</SectionTitle>
                        <CardGrid>
                            {sectionData.map(m => (
                                <InfoBox key={m.id} name={m.name} department={m.department} photo={m.photo} />
                            ))}
                        </CardGrid>
                    </SectionBlock>
                );
            })}
        </>
    );
}

function SimpleLayout({ data }) {
    return (
        <CardGrid>
            {data.map(m => (
                <InfoBox key={m.id} name={m.name} department={m.department} photo={m.photo} />
            ))}
        </CardGrid>
    );
}

export default function Members() {
    const [activeGen, setActiveGen] = useState("14기");

    const genNumber = parseInt(activeGen);
    const currentMembers = members[genNumber] || [];

    return (
        <>
            <TopSection activeGen={activeGen} onGenChange={setActiveGen} />
            <PageContent>
                {genNumber === 14
                    ? <Gen14Layout data={currentMembers} />
                    : <SimpleLayout data={currentMembers} />
                }
            </PageContent>
        </>
    );
}