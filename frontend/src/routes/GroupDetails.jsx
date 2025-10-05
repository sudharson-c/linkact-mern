// client/src/routes/GroupDetails.jsx
import { useMemo, useState } from "react";
import { useParams } from "react-router-dom";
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
  Link as CLink,
  Stack,
  Text,
} from "@chakra-ui/react";

function waLink(phone, text = "") {
  const digits = (phone || "").replace(/\D/g, "");
  const base = `https://wa.me/${digits}`;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}

export default function GroupDetails() {
  const { id } = useParams();
  const {
    groups,
    addContact,
    updateContact,
    deleteContact,
    addWhatsAppGroup,
    deleteWhatsAppGroup,
  } = useGroups();
  const group = useMemo(() => groups.find((g) => g._id === id), [groups, id]);

  const [cForm, setCForm] = useState({
    name: "",
    phoneNumber: "",
    instagramUsername: "",
  });
  const [editing, setEditing] = useState(null);
  const [waForm, setWaForm] = useState({ name: "", link: "" });

  if (!group) return <Text>Loading…</Text>;

  const onAddContact = async (e) => {
    e.preventDefault();
    if (cForm.name.trim() && cForm.phoneNumber.trim()) {
      await addContact(group._id, cForm);
      setCForm({ name: "", phoneNumber: "", instagramUsername: "" });
    }
  };
  const onSaveEdit = async () => {
    if (editing) {
      await updateContact(group._id, editing.id, {
        name: editing.name,
        phoneNumber: editing.phoneNumber,
      });
      setEditing(null);
    }
  };
  const onAddWa = async (e) => {
    e.preventDefault();
    if (waForm.name.trim() && waForm.link.trim()) {
      await addWhatsAppGroup(group._id, {
        name: waForm.name,
        link: waForm.link,
      });
      setWaForm({ name: "", link: "" });
    }
  };

  return (
    <Stack gap={4}>
      <Heading size="md">{group.name}</Heading>

      <HStack as="form" onSubmit={onAddContact}>
        <Input
          placeholder="Contact name"
          value={cForm.name}
          onChange={(e) => setCForm({ ...cForm, name: e.target.value })}
        />
        <Input
          placeholder="Phone (digits)"
          value={cForm.phoneNumber}
          onChange={(e) => setCForm({ ...cForm, phoneNumber: e.target.value })}
        />
        <Input
          placeholder="Instagram username"
          value={cForm.instagramUsername}
          onChange={(e) =>
            setCForm({ ...cForm, instagramUsername: e.target.value })
          }
        />
        <Button type="submit" colorScheme="blue" width={"md"}>
          Add contact
        </Button>
      </HStack>

      {group.whatsappGroups?.length > 0 && (
        <Heading size="sm">WhatsApp Groups</Heading>
      )}
      <Stack>
        {group.whatsappGroups?.map((w) => (
          <Card key={w._id}>
            <CardBody>
              <Flex gap={4} align="center">
                <Box flex="1">
                  <Heading size="sm">{w.title}</Heading>
                  <CLink href={w.inviteLink} target="_blank" color="blue.500">
                    Open invite
                  </CLink>
                </Box>
                <Button
                  size="sm"
                  colorScheme="red"
                  onClick={() => deleteWhatsAppGroup(group._id, w._id)}
                >
                  Remove
                </Button>
              </Flex>
            </CardBody>
          </Card>
        ))}
      </Stack>

      <HStack as="form" onSubmit={onAddWa}>
        <Input
          placeholder="WA group name"
          value={waForm.name}
          onChange={(e) => setWaForm({ ...waForm, name: e.target.value })}
        />
        <Input
          placeholder="Invite link"
          value={waForm.link}
          onChange={(e) => setWaForm({ ...waForm, link: e.target.value })}
        />
        <Button width={"md"} type="submit">
          Link WA group
        </Button>
      </HStack>

      <Heading size="sm">Contacts</Heading>
      <Stack>
        {group.contacts?.map((c) => (
          <Card key={c._id}>
            <CardBody>
              <Flex gap={4} align="center">
                <Box flex="1">
                  <Heading size="sm">{c.name}</Heading>
                  <Text color="gray.600">{c.phoneE164}</Text>
                </Box>
                <HStack>
                  <CLink href={`tel:${c.phoneE164}`}>Call</CLink>
                  <CLink href={waLink(c.phoneE164, "Hi")} target="_blank">
                    WhatsApp
                  </CLink>
                  {c.instagramUsername && (
                    <CLink
                      href={`https://instagram.com/${encodeURIComponent(
                        c.instagramUsername
                      )}`}
                      target="_blank"
                    >
                      Instagram
                    </CLink>
                  )}
                </HStack>
                <Button
                  size="sm"
                  onClick={() =>
                    setEditing({
                      id: c._id,
                      name: c.name,
                      phoneNumber: c.phoneE164,
                    })
                  }
                >
                  Edit
                </Button>
                <Button
                  size="sm"
                  colorScheme="red"
                  onClick={() => deleteContact(group._id, c._id)}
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
            placeholder="Name"
            value={editing.name}
            onChange={(e) => setEditing({ ...editing, name: e.target.value })}
          />
          <Input
            placeholder="Phone"
            value={editing.phoneNumber}
            onChange={(e) =>
              setEditing({ ...editing, phoneNumber: e.target.value })
            }
          />
          <Button onClick={() => setEditing(null)}>Cancel</Button>
          <Button colorScheme="blue" onClick={onSaveEdit}>
            Save
          </Button>
        </HStack>
      )}
    </Stack>
  );
}
