import { html } from 'lit';
import '@illinois-toolkit/ilw-header-menu';
import '@illinois-toolkit/ilw-header-megamenu';


export interface HeaderMenuProps {
  section1label?: string;
  section1Link?: string;
  children1label?: string;
  children1Link?: string;
  section2label?: string;
  section2Link?: string;
  children2label?: string;
  children2Link?: string;
  section3label?: string;
  section3Link?: string; 
  children3label?: string;
  children3Link?: string;
  section4label?: string;
  section4Link?: string;
  children4label?: string;
  children4Link?: string;
  noLandingPages?: boolean;
  MegaMenu?: boolean;
}

export const HeaderMenu = ({
   section1label,
    section1Link,
    children1label,
    children1Link,
    section2label,
    section2Link,
    children2label,
    children2Link,
    section3label,
    section3Link,
    children3label,
    children3Link,
    section4label,
    section4Link,
    children4label,
    children4Link,
    LandingPages = true,
    MegaMenu = false,
}: HeaderMenuProps) => html`

${MegaMenu
  ? html ` <ilw-header-megamenu>
    <ul>
      <li>
        <ilw-header-megamenu-section ?linked=${LandingPages}>
          ${LandingPages
            ? html`<a href="${section1Link}" slot="link">${section1label}</a>`
            : html`<span slot="label">${section1label}</span>`}
        <ul>
          <li><a href="${children1Link}">${children1label}</a>
            <ul>
              <li><a href="${children3Link}">${children3label}</a></li>
              <li><a href="${children3Link}">${children3label}</a></li>
            </ul>
          </li>
        </ul>
        <ul>
          <li><a href="${children2Link}">${children2label}</a>
            <ul>
              <li><a href="${children4Link}">${children4label}</a></li>
              <li><a href="${children4Link}">${children4label}</a></li>
            </ul>
          </li>
        </ul>
        </ilw-header-megamenu-section> </li>
      <li> <ilw-header-megamenu-section ?linked=${LandingPages}>
          ${LandingPages
            ? html`<a href="${section2Link}" slot="link">${section2label}</a>`
            : html`<span slot="label">${section2label}</span>`}
        <ul>
            <li><a href="/">Undergrad Admissions</a></li>
            <li><a href="/">Graduate Admissions</a> 
              <ul>
                <li><a href="/">Degrees</a></li>
                <li><a href="/">Certificates</a></li>
                <li><a href="/">Online Programs</a></li>
              </ul> 
            </li>
          </ul> 
          <span slot="action-right" class="span-2"> 
            <img src="https://fastly.picsum.photos/id/1025/500/400.jpg?hmac=MPFZjsU2UG1Mr3SjMkYP2F9jnhQWyatt6soxbOj0TN4" alt=""> 
          </span>
        </ilw-header-megamenu-section>
      </li>
      <li> <ilw-header-megamenu-section ?linked=${LandingPages}>
          ${LandingPages
            ? html`<a href="${section3Link}" slot="link">${section3label}</a>`
            : html`<span slot="label">${section3label}</span>`}
        <ul>
            <li><a href="/">Student Success</a></li>
            <li><a href="/">Academic Support</a> 
              <ul>
                <li><a href="/">Resources</a></li>
                <li><a href="/">Tutoring</a></li>
                <li><a href="/">Office Hours</a></li>
              </ul> 
            </li>
          </ul> 
          <span slot="action-left" class="span-2">
            <p> Student Help Desk </p>
            <button class="ilw-button ilw-theme-orange-1" style="left: 44%;"> Contact </button>
             <img src='https://picsum.photos/325/300' alt=''> 
          </span>
        </ilw-header-megamenu-section>
      </li>
      <li><a href="${section4Link}">${section4label}</a></li> 
    </ul>
  </ilw-header-megamenu> `
  : html `<ilw-header-menu>
    <ul>
      <li>
        <ilw-header-menu-section ?linked=${LandingPages}>
          ${LandingPages
            ? html`<a href="${section1Link}" slot="link">${section1label}</a>`
            : html`<span slot="label">${section1label}</span>`}
        <ul>
          <li><a href="${children1Link}">${children1label}</a></li>
          <li><a href="${children2Link}">${children2label}</a></li>
           <li>
                    <ilw-header-menu-section linked="">
                      <a slot="link" href="${children3Link}">${children3label}</a>
                      <ul>
                        <li><a href="${children4Link}">${children4label}</a></li>
                      </ul>
                    </ilw-header-menu-section>
                  </li>
        </ul> </ilw-header-menu-section> </li>
      <li> <a href="${section2Link}">${section2label}</a> </li>
      <li> <a href="${section3Link}">${section3label}</a> </li>
      <li>
        <ilw-header-menu-section ?linked=${LandingPages}>
          ${LandingPages
            ? html`<a href="${section4Link}" slot="link">${section4label}</a>`
            : html`<span slot="label">${section4label}</span>`}
        <ul>
                <li><a href="/programlist_prod/index.html">Production Programs</a></li>
                <li><a href="/programlist_test/index.html">Test Programs</a></li>
              </ul> 
            </ilw-header-menu-section>
      </li>
      
    </ul>
  </ilw-header-menu>
  `}

  
`;