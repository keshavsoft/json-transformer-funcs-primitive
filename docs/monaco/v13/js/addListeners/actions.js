let editors = {};

export const actions = {
  setEditors: (nextEditors = {}) => {
    editors = nextEditors;
  },
  renderButtonClickFunc: (event, matchElement) => {
    console.log("event, matchElement : ", event, matchElement);

  },
  generateSpecButtonClickFunc: (event, matchElement) => {
    console.log("kkkkkkkkk, matchElement : ", event, matchElement);
    const template = JSON.parse(editors.templateEditor.getValue());
    const data = JSON.parse(editors.dataEditor.getValue());
    const applyTemplate = window.ks.transformer.funcs.primitive.applyTemplate;
    const result = applyTemplate(data, template, true);
    console.log("result : ", result);
  }
};

export default actions;

