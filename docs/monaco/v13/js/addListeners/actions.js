let editors = {};

export const actions = {
  setEditors: (nextEditors = {}) => {
    editors = nextEditors;
  },
  generateSpecButtonClickFunc: (event, matchElement) => {
    const template = JSON.parse(editors.templateEditor.getValue());
    const data = JSON.parse(editors.dataEditor.getValue());
    const applyTemplate = window.ks.transformer.funcs.primitive.applyTemplate;
    const result = applyTemplate(data, template, true);
    editors.specEditor.setValue(JSON.stringify(result, null, 4));
  }
};

export default actions;