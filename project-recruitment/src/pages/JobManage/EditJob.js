import { Form, message, Row, Col, Button, Select, Switch, Input, Modal, Tooltip } from "antd";
import { rules } from "../../contants/rules";
import { useEffect, useState } from "react";
import { getAllTag } from "../../services/tagsService";
import { getListCity } from "../../services/cityServices";
import { getTimeCurrent } from "../../helpers/getTime";
import { updateJob } from "../../services/jobService";
import { EditOutlined } from '@ant-design/icons';

const { TextArea } = Input;

function EditJob(props) {
    const [mess, contextHolder] = message.useMessage();
    const { record, onReload } = props;
    const [form] = Form.useForm();
    const [tags, setTags] = useState([]);
    const [city, setCity] = useState([]);
    const [isModalOpen, setIsModalOpen] = useState(false);

    const showModal = () => {
        setIsModalOpen(true);
        // Set initial values khi mở modal
        form.setFieldsValue(record);
    }

    const handleCancel = () => {
        form.resetFields();
        setIsModalOpen(false);
    }

    useEffect(() => {
        const fetchApi = async () => {
            const response = await getAllTag();
            if (response) {
                setTags(response);
            }
        };
        fetchApi();
    }, [])

    useEffect(() => {
        const fetchApi = async () => {
            const response = await getListCity();
            if (response) {
                setCity(response);
            }
        };
        fetchApi();
    }, []);

    const handleFinish = async (values) => {
        try {
            values.updatedAt = getTimeCurrent();
            // Truyền id và values vào updateJob
            const response = await updateJob(record.id, values);

            if (response) {
                setIsModalOpen(false);
                form.resetFields();
                onReload();
                mess.open({
                    type: "success",
                    content: "Cập nhật thành công",
                    duration: 5,
                });
            } else {
                mess.open({
                    type: "error",
                    content: "Cập nhật không thành công",
                    duration: 3,
                });
            }
        } catch (error) {
            console.error("Error updating job:", error);
            mess.open({
                type: "error",
                content: "Có lỗi xảy ra khi cập nhật",
                duration: 3,
            });
        }
    }

    return (
        <>
            {contextHolder}

            <Tooltip title="Chỉnh sửa">
                <Button
                   className="ml-5"
                    icon={<EditOutlined />}
                    onClick={showModal}
                    style={{ marginLeft: 8 }}
                />
            </Tooltip>

            <Modal
                title="Chỉnh sửa Job"
                open={isModalOpen}
                onCancel={handleCancel}
                footer={null}
                width={800}
                destroyOnClose
            >
                <Form
                    onFinish={handleFinish}
                    layout="vertical"
                    form={form}
                >
                    <Row gutter={[20, 20]}>
                        <Col span={24}>
                            <Form.Item label="Tên job" name="name" rules={rules}>
                                <Input />
                            </Form.Item>
                        </Col>
                        <Col span={16}>
                            <Form.Item label="Tags" name="tags" rules={rules}>
                                <Select mode="multiple" options={tags} />
                            </Form.Item>
                        </Col>
                        <Col span={8}>
                            <Form.Item label="Mức lương" name="salary" rules={rules}>
                                <Input addonAfter="$" />
                            </Form.Item>
                        </Col>
                        <Col span={24}>
                            <Form.Item label="Thành phố" name="city" rules={rules}>
                                <Select mode="multiple" options={city} />
                            </Form.Item>
                        </Col>
                        <Col span={24}>
                            <Form.Item label="Mô tả" name="description">
                                <TextArea rows={6} />
                            </Form.Item>
                        </Col>
                        <Col span={24}>
                            <Form.Item valuePropName="checked" label="Trạng thái" name="status">
                                <Switch checkedChildren="Bật" unCheckedChildren="Tắt" />
                            </Form.Item>
                        </Col>
                        <Col span={24}>
                            <Form.Item>
                                <Button type="primary" htmlType="submit" style={{ marginRight: 8 }}>
                                    Cập nhật
                                </Button>
                                <Button onClick={handleCancel}>
                                    Hủy
                                </Button>
                            </Form.Item>
                        </Col>
                    </Row>
                </Form>
            </Modal>
        </>
    )
}

export default EditJob;