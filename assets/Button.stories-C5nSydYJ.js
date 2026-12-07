import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t,t as n}from"./runtime-w75B0lPS.js";import{h as r,y as i}from"./iframe-BSwrM7kw.js";var a;function o(){return(o=e((()=>{r(),a=({backgroundColor:e,fillColor:t,colorTheme:n,label:r,onClick:a})=>i`
  <div style="background-color: var(${e})">
    <button
      type="button"
      class=${[`ilw-button`,`ilw-theme-${t}-${n}`].join(` `)}
      @click=${a}
    >
      ${r}
    </button>
  </div>
  `})))()}var s,c,l,u,d,f;function p(){return(p=e((()=>{n(),o(),t(),{fn:s}=__STORYBOOK_MODULE_TEST__,c={title:`Components/Button`,tags:[`autodocs`],render:e=>a(e),argTypes:{backgroundColor:{control:{type:`select`},options:[`--il-orange`,`--il-blue`,`--il-white`]},fillColor:{control:{type:`select`},options:[`orange`,`blue`]},colorTheme:{control:{type:`select`},options:[`outline`,`solid`,`inverse`]}},args:{onClick:s()}},l={args:{label:`Orange Button`,backgroundColor:`--il-white`,fillColor:`orange`,colorTheme:`outline`}},u={args:{label:`Secondary Button`,backgroundColor:`--il-white`,colorTheme:`solid`,fillColor:`blue`}},d={args:{label:`Tertiary Button`,backgroundColor:`--il-blue`,fillColor:`blue`,colorTheme:`inverse`}},f=[`Primary`,`Secondary`,`Tertiary`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Orange Button',
    backgroundColor: '--il-white',
    fillColor: 'orange',
    colorTheme: 'outline',
  },
}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Secondary Button',
    backgroundColor: '--il-white',
    colorTheme: 'solid',
    fillColor: 'blue',
  },
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Tertiary Button',
    backgroundColor: '--il-blue',
    fillColor: 'blue',
    colorTheme: 'inverse'
  },
}`,...d.parameters?.docs?.source}}}})))()}p();export{l as Primary,u as Secondary,d as Tertiary,f as __namedExportsOrder,c as default};