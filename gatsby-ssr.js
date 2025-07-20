/**
 * Adding Language attribute to <html> tag
 */
export const onRenderBody = ({ setHtmlAttributes }) => {
    setHtmlAttributes({ lang: "en" })
}
