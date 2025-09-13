import {Button, Form, Input, Layout, Typography} from 'antd';
import {useProgress} from "@/context/progressContext";

const contentStyle = {
  textAlign: 'start',
  minHeight: "calc(100vh + 60px)",
  color: '#fff',
  backgroundColor: '#e4e8ff',
  padding: "1rem",
};


export default function AppSider() {
  const {addAsset} = useProgress()
  const [form] = Form.useForm()

  const onFinish = values => {
    addAsset({
      name: values.technology,
      description: values.description,
      status: false
    });

    form.resetFields();
  };

  return (
    <Layout.Sider
      style={contentStyle}
      width={300}
    >
      <Typography.Title
        style={{margin: 0, marginBottom: 15}}
        level={2}
      >Add technology</Typography.Title>
      <Form
        form={form}
        name="basic"
        labelCol={{span: 8}}
        wrapperCol={{span: 32}}
        layout="vertical"
        style={{width: 260, justifyContent: "start"}}
        initialValues={{remember: true}}
        onFinish={onFinish}
        autoComplete="off"
      >
        <Form.Item
          label="Technology"
          name="technology"
          rules={[{required: true, message: 'Please input your technology!'}]}
        >
          <Input />
        </Form.Item>

        <Form.Item
          label="Description"
          name="description"
          rules={[{required: true, message: 'Please input your description!'}]}
        >
          <Input />
        </Form.Item>
        <Form.Item style={{textAlign: 'left'}}>
          <Button
            type="primary"
            htmlType="submit"
          >
            Submit
          </Button>
        </Form.Item>
      </Form>
    </Layout.Sider>
  )
}