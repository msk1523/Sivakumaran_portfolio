import { ScrollControls, Scroll, Stars } from '@react-three/drei';
import { Spaceship } from './Spaceship';
import { Overlay } from './Overlay';


export const Experience = ({ data }) => {
    return (
        <ScrollControls pages={data.length + 1} damping={0.3}>
            {/* 3D Content that moves with scroll */}
            <Spaceship sectionCount={data.length} />

            {/* HTML Overlay for text */}
            <Scroll html style={{ width: '100%' }}>
                <Overlay data={data} />
            </Scroll>
        </ScrollControls>
    );
};
