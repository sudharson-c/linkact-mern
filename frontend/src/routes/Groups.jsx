// client/src/routes/Groups.jsx
import { useState } from "react";
import { Link } from "react-router-dom";
import { useGroups } from "../hooks/useGroups";
import {
  Box,
  Button,
  Card,
  CardBody,
  Flex,
  Heading,
  HStack,
  Input,
  Stack,
  Text,
} from "@chakra-ui/react";

export default function Groups() {
  const { groups, addGroup, updateGroup, deleteGroup } = useGroups();
  const [name, setName] = useState("");
  const [editing, setEditing] = useState(null);

  const onAdd = async (e) => {
    e.preventDefault();
    if (name.trim()) {
      await addGroup(name.trim());
      setName("");
    }
  };
  const onSave = async () => {
    if (editing && editing.name.trim()) {
      await updateGroup(editing._id, { name: editing.name.trim() });
      setEditing(null);
    }
  };

  return (
    <Stack gap={4}>
      <HStack as="form" onSubmit={onAdd}>
        <Input
          placeholder="New group name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <Button type="submit" colorScheme="blue">
          Add
        </Button>
      </HStack>

      <Stack>
        {groups.map((g) => (
          <Card key={g._id}>
            <CardBody>
              <Flex gap={4} align="center">
                <Box flex="1">
                  <Heading size="sm">{g.name}</Heading>
                  <Text color="gray.600" fontSize="sm">
                    {g.contacts?.length || 0} contacts
                    {g.whatsappGroups?.length
                      ? ` • ${g.whatsappGroups.length} WA groups`
                      : ""}
                  </Text>
                </Box>
                <Button
                  as={Link}
                  to={`/groups/${g._id}`}
                  size="sm"
                  colorScheme="green"
                >
                  Open
                </Button>
                <Button
                  size="sm"
                  onClick={() => setEditing({ _id: g._id, name: g.name })}
                >
                  Edit
                </Button>
                <Button
                  size="sm"
                  colorScheme="red"
                  onClick={() => deleteGroup(g._id)}
                >
                  Delete
                </Button>
              </Flex>
            </CardBody>
          </Card>
        ))}
      </Stack>

      {editing && (
        <HStack>
          <Input
            value={editing.name}
            onChange={(e) => setEditing({ ...editing, name: e.target.value })}
          />
          <Button onClick={() => setEditing(null)}>Cancel</Button>
          <Button colorScheme="blue" onClick={onSave}>
            Save
          </Button>
        </HStack>
      )}
    </Stack>
  );
}
