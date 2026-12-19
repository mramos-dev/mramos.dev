import linkedInLogo from '../img/in.png';
import githubLogo from '../img/gh.png'
import { Navbar, Alignment, AnchorButton } from "@blueprintjs/core";
import type { State } from '../interfaces';

export const Footer = ({ state }: { state: State }) => {
    return (
        <footer >
            <Navbar >
                <Navbar.Group align={Alignment.LEFT}>
                    <Navbar.Heading>Do Great Things!</Navbar.Heading>
                </Navbar.Group>
                <Navbar.Group align={Alignment.RIGHT}>
                    <AnchorButton
                        variant="minimal"
                        href="https://www.linkedin.com/in/marco-ramos-dev"
                        text={
                            <span>
                                <img src={linkedInLogo} alt="linkedin" height={20} /> {state.viewport.width >= 475 && "marco-ramos-dev"}
                            </span>} />
                    <AnchorButton
                        variant="minimal"
                        href="https://github.com/mramos-dev"
                        text={
                            <span>
                                <img src={githubLogo} alt="github" height={20} /> {state.viewport.width >= 475 && "mramos-dev"}
                            </span>} />
                </Navbar.Group>
            </Navbar>
        </footer>
    );
};
