import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import CodeIcon from '@mui/icons-material/Code';
import DashboardCustomizeIcon from '@mui/icons-material/DashboardCustomize';
import DataObjectIcon from '@mui/icons-material/DataObject';
import GitHubIcon from '@mui/icons-material/GitHub';
import SecurityIcon from '@mui/icons-material/Security';
import StorageIcon from '@mui/icons-material/Storage';
import {
    Box,
    Button,
    Card,
    CardContent,
    Chip,
    Container,
    Stack,
    Typography,
} from '@mui/material';

const features = [
    {
        title: 'Automatic CRUD',
        description:
            'Generate typed React forms and Material UI DataGrid screens directly from Doctrine metadata.',
        icon: <AutoAwesomeIcon fontSize="large" />,
    },
    {
        title: 'API Platform',
        description:
            'Use protected admin APIs and explicitly expose public frontend operations.',
        icon: <DataObjectIcon fontSize="large" />,
    },
    {
        title: 'Smart Relations',
        description:
            'Doctrine relations become searchable single and multiple selectors automatically.',
        icon: <StorageIcon fontSize="large" />,
    },
    {
        title: 'Symfony Security',
        description:
            'Session authentication and admin roles protect the dashboard and administration APIs.',
        icon: <SecurityIcon fontSize="large" />,
    },
    {
        title: 'Per-Entity Configuration',
        description:
            'Configure editable fields, visible columns, labels, search fields, and CRUD actions.',
        icon: <DashboardCustomizeIcon fontSize="large" />,
    },
    {
        title: 'Modern Frontend',
        description:
            'Built with React, TypeScript, Material UI, Tailwind CSS, and CKEditor.',
        icon: <CodeIcon fontSize="large" />,
    },
];

const commands = [
    'php bin/console make:entity Article --api-resource',
    'php bin/console make:migration',
    'php bin/console doctrine:migrations:migrate',
    'php bin/console majpanel Article',
    'npm run dev',
];

export default function HomePage() {
    const repositoryUrl = 'https://github.com/majpanel/standard';
    const docsUrl = 'https://github.com/majpanel/standard#readme';

    return (
        <Box className="min-h-screen bg-slate-950 text-white">
            <Box
                component="header"
                className="border-b border-white/10 bg-slate-950/90 backdrop-blur"
            >
                <Container
                    maxWidth="lg"
                    className="flex min-h-18 items-center justify-between gap-4"
                >
                    <Stack direction="row" spacing={1.5} className="items-center">
                        <Box className="grid size-10 place-items-center rounded-xl bg-blue-500 shadow-lg shadow-blue-500/30">
                            <DashboardCustomizeIcon />
                        </Box>

                        <Typography
                            variant="h6"
                            component="span"
                            className="font-extrabold!"
                        >
                            MajPanel
                        </Typography>
                    </Stack>

                    <Stack direction="row" spacing={1}>
                        <Button
                            component="a"
                            href={docsUrl}
                            target="_blank"
                            rel="noreferrer"
                            color="inherit"
                        >
                            Documentation
                        </Button>

                        <Button
                            component="a"
                            href={repositoryUrl}
                            target="_blank"
                            rel="noreferrer"
                            variant="contained"
                            startIcon={<GitHubIcon />}
                        >
                            View on GitHub
                        </Button>
                    </Stack>
                </Container>
            </Box>

            <Box component="main">
                <Box className="relative overflow-hidden border-b border-white/10">
                    <Box className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(59,130,246,.28),transparent_38%),radial-gradient(circle_at_80%_20%,rgba(168,85,247,.2),transparent_32%)]" />

                    <Container
                        maxWidth="lg"
                        className="relative py-24 md:py-32"
                    >
                        <Box className="max-w-4xl">
                            <Chip
                                label="Symfony + React administration"
                                color="primary"
                                className="mb-6"
                            />

                            <Typography
                                component="h1"
                                className="max-w-4xl text-5xl! leading-[1.05]! font-black! tracking-tight! md:text-7xl!"
                            >
                                Build an admin panel from your Doctrine entities.
                            </Typography>

                            <Typography className="mt-7 max-w-2xl text-lg! leading-8! text-slate-300 md:text-xl!">
                                MajPanel turns API Platform resources into
                                configurable React CRUD screens with secure
                                Symfony authentication, relations, validation,
                                and rich-text editing.
                            </Typography>

                            <Stack
                                direction={{ xs: 'column', sm: 'row' }}
                                spacing={2}
                                className="mt-9"
                            >
                                <Button
                                    component="a"
                                    href={repositoryUrl}
                                    target="_blank"
                                    rel="noreferrer"
                                    size="large"
                                    variant="contained"
                                    startIcon={<GitHubIcon />}
                                >
                                    Get MajPanel
                                </Button>

                                <Button
                                    component="a"
                                    href={docsUrl}
                                    target="_blank"
                                    rel="noreferrer"
                                    size="large"
                                    variant="outlined"
                                    color="inherit"
                                >
                                    Read Documentation
                                </Button>
                            </Stack>
                        </Box>
                    </Container>
                </Box>

                <Container maxWidth="lg" className="py-20">
                    <Box className="mb-10 max-w-2xl">
                        <Typography
                            variant="overline"
                            color="primary.light"
                            className="font-extrabold!"
                        >
                            What you get
                        </Typography>

                        <Typography
                            variant="h3"
                            component="h2"
                            className="mt-2 font-extrabold!"
                        >
                            A practical Symfony admin toolkit
                        </Typography>
                    </Box>

                    <Box className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                        {features.map((feature) => (
                            <Card
                                key={feature.title}
                                className="h-full border border-white/10 bg-white/5! text-white! shadow-none! backdrop-blur"
                            >
                                <CardContent className="p-6!">
                                    <Box className="mb-5 grid size-12 place-items-center rounded-xl bg-blue-500/15 text-blue-300">
                                        {feature.icon}
                                    </Box>

                                    <Typography
                                        variant="h6"
                                        component="h3"
                                        className="font-extrabold!"
                                    >
                                        {feature.title}
                                    </Typography>

                                    <Typography className="mt-2 leading-7! text-slate-300!">
                                        {feature.description}
                                    </Typography>
                                </CardContent>
                            </Card>
                        ))}
                    </Box>
                </Container>

                <Box className="border-y border-white/10 bg-slate-900/70">
                    <Container
                        maxWidth="lg"
                        className="grid items-center gap-12 py-20 lg:grid-cols-2"
                    >
                        <Box>
                            <Typography
                                variant="overline"
                                color="primary.light"
                                className="font-extrabold!"
                            >
                                One command workflow
                            </Typography>

                            <Typography
                                variant="h3"
                                component="h2"
                                className="mt-2 font-extrabold!"
                            >
                                Entity to admin in minutes
                            </Typography>

                            <Typography className="mt-5 text-lg! leading-8! text-slate-300">
                                Create an API resource, migrate the database,
                                and let MajPanel inspect scalar fields and
                                Doctrine associations.
                            </Typography>
                        </Box>

                        <Box className="overflow-x-auto rounded-2xl border border-white/10 bg-black/40 p-6 shadow-2xl">
                            {commands.map((command, index) => (
                                <Box
                                    component="code"
                                    key={command}
                                    className="flex min-w-max gap-4 py-2 font-mono text-sm text-slate-200"
                                >
                                    <span className="select-none text-blue-400">
                                        {String(index + 1).padStart(2, '0')}
                                    </span>

                                    <span>{command}</span>
                                </Box>
                            ))}
                        </Box>
                    </Container>
                </Box>

                <Container maxWidth="md" className="py-20 text-center">
                    <Typography
                        variant="h3"
                        component="h2"
                        className="font-black!"
                    >
                        Ready to build your admin panel?
                    </Typography>

                    <Typography className="mx-auto mt-4 max-w-2xl text-lg! text-slate-300">
                        Explore the MajPanel repository, installation guide,
                        examples, and available configuration options.
                    </Typography>

                    <Button
                        component="a"
                        href={repositoryUrl}
                        target="_blank"
                        rel="noreferrer"
                        variant="contained"
                        size="large"
                        startIcon={<GitHubIcon />}
                        className="mt-8!"
                    >
                        Open MajPanel on GitHub
                    </Button>
                </Container>
            </Box>

            <Box
                component="footer"
                className="border-t border-white/10 py-8 text-center text-sm text-slate-400"
            >
                MajPanel · Symfony · API Platform · React · Material UI ·
                TypeScript
            </Box>
        </Box>
    );
}